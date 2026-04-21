#!/usr/bin/env node
/**
 * X自動投稿Skill - Typefully API v2 連携スクリプト
 *
 * コマンド:
 *   me                                    - 認証ユーザー情報を取得
 *   social-sets                           - Social Set一覧を取得
 *   fetch <URL>                           - URLからコンテンツを取得
 *   upload-media <SOCIAL_SET_ID> <FILE>   - メディアをアップロード
 *   create-draft <SOCIAL_SET_ID> <JSON>   - 下書きを作成
 *   schedule <SS_ID> <DRAFT_ID> <ISO>     - 下書きをスケジュール
 *   list-drafts <SOCIAL_SET_ID>           - 下書き一覧を取得
 */

const https = require('https');
const http = require('http');
const fs = require('fs');
const path = require('path');
const { URL } = require('url');

// ─── 設定 ───────────────────────────────────────────────────────────────
const TYPEFULLY_API_KEY = process.env.TYPEFULLY_API_KEY;
const TYPEFULLY_BASE = 'https://api.typefully.com';

// ─── ユーティリティ ─────────────────────────────────────────────────────

function exitWithError(message) {
  console.error(JSON.stringify({ success: false, error: message }));
  process.exit(1);
}

function checkApiKey() {
  if (!TYPEFULLY_API_KEY) {
    exitWithError(
      '❌ エラー: TYPEFULLY_API_KEY が設定されていません。\n' +
      '設定方法:\n' +
      '  1. https://typefully.com → Settings → API でキーを生成\n' +
      '  2. export TYPEFULLY_API_KEY="your-api-key" を実行\n' +
      '  3. ~/.zshrc に追記して永続化'
    );
  }
}

/**
 * HTTP(S)リクエスト
 */
function request(urlStr, options = {}) {
  return new Promise((resolve, reject) => {
    const parsedUrl = new URL(urlStr);
    const protocol = parsedUrl.protocol === 'https:' ? https : http;

    const reqOptions = {
      hostname: parsedUrl.hostname,
      port: parsedUrl.port,
      path: parsedUrl.pathname + parsedUrl.search,
      method: options.method || 'GET',
      headers: {
        'User-Agent': 'X-Auto-Post-Skill/2.0',
        ...options.headers,
      },
    };

    const req = protocol.request(reqOptions, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        // Follow redirects
        if ([301, 302, 303, 307, 308].includes(res.statusCode) && res.headers.location) {
          request(res.headers.location, options).then(resolve).catch(reject);
          return;
        }
        if (res.statusCode >= 200 && res.statusCode < 300) {
          try {
            resolve({ status: res.statusCode, data: JSON.parse(data), raw: data });
          } catch {
            resolve({ status: res.statusCode, data: null, raw: data });
          }
        } else if (res.statusCode === 429) {
          reject(new Error('❌ エラー: Typefully APIのレート制限に達しました。しばらく待ってから再試行してください。'));
        } else if (res.statusCode === 401) {
          reject(new Error('❌ エラー: APIキーが無効です。Typefully Settings → API で確認してください。'));
        } else if (res.statusCode === 403) {
          reject(new Error('❌ エラー: この操作の権限がありません。APIキーの権限を確認してください。'));
        } else {
          reject(new Error(`HTTPエラー ${res.statusCode}: ${data}`));
        }
      });
    });

    req.on('error', (err) => {
      reject(new Error(`❌ エラー: ネットワーク接続に問題があります。${err.message}`));
    });

    req.setTimeout(30000, () => {
      req.destroy();
      reject(new Error('❌ エラー: リクエストがタイムアウトしました。'));
    });

    if (options.body) {
      const bodyStr = typeof options.body === 'string' ? options.body : JSON.stringify(options.body);
      req.write(bodyStr);
    }

    req.end();
  });
}

/**
 * Typefully API v2 リクエスト
 */
async function typefullyAPI(endpoint, options = {}) {
  checkApiKey();
  const url = `${TYPEFULLY_BASE}${endpoint}`;
  return request(url, {
    ...options,
    headers: {
      'Authorization': `Bearer ${TYPEFULLY_API_KEY}`,
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });
}

// ─── コマンド: me ───────────────────────────────────────────────────────

async function getMe() {
  try {
    const res = await typefullyAPI('/v2/me');
    console.log(JSON.stringify({ success: true, user: res.data }, null, 2));
  } catch (err) {
    exitWithError(`ユーザー情報の取得に失敗: ${err.message}`);
  }
}

// ─── コマンド: social-sets ──────────────────────────────────────────────

async function getSocialSets() {
  try {
    const res = await typefullyAPI('/v2/social-sets');
    const sets = res.data?.results || res.data || [];
    console.log(JSON.stringify({ success: true, social_sets: sets }, null, 2));
  } catch (err) {
    exitWithError(`Social Set一覧の取得に失敗: ${err.message}`);
  }
}

// ─── コマンド: fetch ────────────────────────────────────────────────────

async function fetchContent(url) {
  try {
    const parsedUrl = new URL(url);
    const hostname = parsedUrl.hostname.toLowerCase();

    let result = {
      source_url: url,
      platform: 'unknown',
      texts: [],
      images: [],
    };

    // プラットフォーム判定
    if (hostname.includes('twitter.com') || hostname.includes('x.com')) {
      result.platform = 'twitter';
    } else if (hostname.includes('threads.net')) {
      result.platform = 'threads';
    } else {
      result.platform = 'web';
    }

    // Twitter/X: fxtwitter APIで取得
    if (result.platform === 'twitter') {
      const tweetPath = parsedUrl.pathname;
      const fxUrl = `https://api.fxtwitter.com${tweetPath}`;
      try {
        const fxRes = await request(fxUrl, { headers: { 'Accept': 'application/json' } });
        if (fxRes.data && fxRes.data.tweet) {
          const tweet = fxRes.data.tweet;
          result.texts.push(tweet.text || '');
          result.author = tweet.author?.name || '';
          result.authorHandle = tweet.author?.screen_name || '';
          if (tweet.media?.photos) {
            result.images = tweet.media.photos.map(p => p.url);
          }
          if (tweet.media?.videos) {
            result.videos = tweet.media.videos.map(v => v.url);
          }
        }
      } catch (e) {
        // フォールバック
      }
    }

    // 汎用フォールバック: OGP情報
    if (result.texts.length === 0) {
      try {
        const pageRes = await request(url, {
          headers: { 'Accept': 'text/html', 'User-Agent': 'Mozilla/5.0 (compatible; bot)' }
        });
        const html = pageRes.raw || '';
        const ogDesc = html.match(/<meta[^>]*property="og:description"[^>]*content="([^"]*)"/)
          || html.match(/<meta[^>]*content="([^"]*)"[^>]*property="og:description"/);
        const ogTitle = html.match(/<meta[^>]*property="og:title"[^>]*content="([^"]*)"/)
          || html.match(/<meta[^>]*content="([^"]*)"[^>]*property="og:title"/);
        const ogImage = html.match(/<meta[^>]*property="og:image"[^>]*content="([^"]*)"/)
          || html.match(/<meta[^>]*content="([^"]*)"[^>]*property="og:image"/);

        if (ogTitle) result.title = decode(ogTitle[1]);
        if (ogDesc) result.texts.push(decode(ogDesc[1]));
        if (ogImage) result.images.push(ogImage[1]);

        if (result.texts.length === 0) {
          const t = html.match(/<title[^>]*>([^<]*)<\/title>/i);
          if (t) result.texts.push(decode(t[1]));
        }
      } catch (e) {
        exitWithError(`❌ エラー: URLからコンテンツを取得できませんでした。${e.message}`);
      }
    }

    if (result.texts.length === 0) {
      exitWithError('❌ エラー: URLからテキストコンテンツを抽出できませんでした。');
    }

    console.log(JSON.stringify({ success: true, ...result }, null, 2));
  } catch (err) {
    exitWithError(`❌ エラー: ${err.message}`);
  }
}

function decode(str) {
  return str.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&#x27;/g, "'")
    .replace(/&#(\d+);/g, (_, c) => String.fromCharCode(c));
}

// ─── コマンド: create-draft ─────────────────────────────────────────────

async function createDraft(socialSetId, jsonStr) {
  try {
    let payload;
    try {
      payload = JSON.parse(jsonStr);
    } catch {
      // 単純テキストとして扱う
      payload = {
        platforms: {
          x: { enabled: true, posts: [{ text: jsonStr }] }
        }
      };
    }

    // platformsが未指定ならX用にラップ
    if (!payload.platforms) {
      const text = payload.text || payload.content || jsonStr;
      payload = {
        platforms: {
          x: { enabled: true, posts: [{ text }] }
        }
      };
    }

    const res = await typefullyAPI(`/v2/social-sets/${socialSetId}/drafts`, {
      method: 'POST',
      body: payload,
    });

    const draft = res.data;

    // スケジュール候補を生成（JST）
    const schedules = generateScheduleCandidates();

    console.log(JSON.stringify({
      success: true,
      draft_id: draft?.id || 'unknown',
      draft_url: draft?.id ? `https://typefully.com/drafts/${draft.id}` : null,
      social_set_id: socialSetId,
      schedule_candidates: schedules,
      raw_response: draft,
    }, null, 2));
  } catch (err) {
    exitWithError(`❌ エラー: 下書き作成に失敗しました。${err.message}`);
  }
}

function generateScheduleCandidates() {
  const now = new Date();
  const jstNow = new Date(now.getTime() + 9 * 3600000);
  const hour = jstNow.getUTCHours();
  const candidates = [];

  if (hour < 19) {
    const d = new Date(jstNow); d.setUTCHours(19, 0, 0, 0);
    candidates.push({ label: '今日 19:00 JST（夕方）', iso: new Date(d.getTime() - 9 * 3600000).toISOString() });
  }

  const tom = new Date(jstNow); tom.setUTCDate(tom.getUTCDate() + 1);
  for (const [h, label] of [[9, '朝'], [12, '昼'], [19, '夕方']]) {
    const d = new Date(tom); d.setUTCHours(h, 0, 0, 0);
    candidates.push({ label: `明日 ${h}:00 JST（${label}）`, iso: new Date(d.getTime() - 9 * 3600000).toISOString() });
  }

  return candidates;
}

// ─── コマンド: schedule ─────────────────────────────────────────────────

async function scheduleDraft(socialSetId, draftId, isoDate) {
  try {
    const res = await typefullyAPI(`/v2/social-sets/${socialSetId}/drafts/${draftId}`, {
      method: 'PATCH',
      body: { publish_at: isoDate },
    });

    console.log(JSON.stringify({
      success: true,
      draft_id: draftId,
      scheduled_at: isoDate,
      message: `✅ スケジュール設定完了`,
    }, null, 2));
  } catch (err) {
    exitWithError(`❌ エラー: スケジュール設定に失敗しました。${err.message}`);
  }
}

// ─── コマンド: list-drafts ──────────────────────────────────────────────

async function listDrafts(socialSetId) {
  try {
    const res = await typefullyAPI(`/v2/social-sets/${socialSetId}/drafts?limit=20`);
    console.log(JSON.stringify({ success: true, drafts: res.data }, null, 2));
  } catch (err) {
    exitWithError(`❌ エラー: 下書き一覧の取得に失敗しました。${err.message}`);
  }
}

// ─── コマンド: upload-media ─────────────────────────────────────────────

async function uploadMedia(socialSetId, filePath) {
  try {
    // Step 1: プリサインURLを取得
    const ext = path.extname(filePath).slice(1) || 'png';
    const mimeMap = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', gif: 'image/gif', mp4: 'video/mp4', webp: 'image/webp' };
    const contentType = mimeMap[ext] || 'application/octet-stream';

    const res = await typefullyAPI(`/v2/social-sets/${socialSetId}/media/upload`, {
      method: 'POST',
      body: { content_type: contentType, filename: path.basename(filePath) },
    });

    const uploadData = res.data;
    console.log(JSON.stringify({
      success: true,
      media_id: uploadData?.id || uploadData?.media_id,
      upload_url: uploadData?.upload_url,
      message: '✅ メディアアップロード準備完了。プリサインURLにPUTしてください。',
      raw: uploadData,
    }, null, 2));
  } catch (err) {
    console.log(JSON.stringify({
      success: false,
      warning: `⚠️ 警告: メディアアップロードに失敗しました。テキストのみで投稿します。`,
      detail: err.message,
    }, null, 2));
  }
}

// ─── メインルーター ─────────────────────────────────────────────────────

async function main() {
  const args = process.argv.slice(2);
  const command = args[0];

  if (!command) {
    console.log(`
X自動投稿Skill - Typefully API v2 連携スクリプト

コマンド:
  me                                        認証ユーザー情報を取得
  social-sets                               Social Set一覧（Xアカウント確認）
  fetch <URL>                               URLからコンテンツを取得
  create-draft <SOCIAL_SET_ID> <JSON|TEXT>   下書きを作成
  schedule <SS_ID> <DRAFT_ID> <ISO_DATE>     スケジュール設定
  list-drafts <SOCIAL_SET_ID>               下書き一覧
  upload-media <SOCIAL_SET_ID> <FILE_PATH>   メディアアップロード

環境変数:
  TYPEFULLY_API_KEY    Typefully APIキー（必須）
    → https://typefully.com → Settings → API で生成
`);
    return;
  }

  switch (command) {
    case 'me': await getMe(); break;
    case 'social-sets': await getSocialSets(); break;
    case 'fetch':
      if (!args[1]) exitWithError('URLを指定してください');
      await fetchContent(args[1]); break;
    case 'create-draft':
      if (!args[1] || !args[2]) exitWithError('Social Set IDとコンテンツを指定してください');
      await createDraft(args[1], args.slice(2).join(' ')); break;
    case 'schedule':
      if (!args[1] || !args[2] || !args[3]) exitWithError('Social Set ID, Draft ID, ISO日時を指定してください');
      await scheduleDraft(args[1], args[2], args[3]); break;
    case 'list-drafts':
      if (!args[1]) exitWithError('Social Set IDを指定してください');
      await listDrafts(args[1]); break;
    case 'upload-media':
      if (!args[1] || !args[2]) exitWithError('Social Set IDとファイルパスを指定してください');
      await uploadMedia(args[1], args[2]); break;
    default:
      exitWithError(`不明なコマンド「${command}」`);
  }
}

main().catch((err) => exitWithError(`予期しないエラー: ${err.message}`));
