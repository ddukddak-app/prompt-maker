/* 뚝딱 프롬프트 — 서비스워커
 * GitHub Pages 서브패스(예: https://<user>.github.io/<repo>/)에서도 동작하도록
 * 모든 경로를 "이 파일의 위치(등록 scope)" 기준 상대 경로로만 다룬다.
 * 절대 경로("/...")는 쓰지 않는다.
 *
 * 업데이트 방법: 정적 파일이 바뀌면 아래 VERSION을 올려서 배포한다.
 * (새 서비스워커가 설치될 때 모든 파일을 새로 내려받아 캐시에 다시 넣는다.)
 */
"use strict";

const VERSION = "v1";
const CACHE_PREFIX = "ddukddak-prompt-";
const CACHE_NAME = CACHE_PREFIX + VERSION;
const SCOPE = self.registration.scope; // 예: https://user.github.io/prompt-maker/

const PRECACHE_PATHS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./prompts.js",
  "./preview-data-1.js",
  "./preview-data-2.js",
  "./icons/favicon-32.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-192.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png"
];

function scopedUrl(path) {
  return new URL(path, SCOPE).href;
}

/* ── 설치: 앱 껍데기와 모든 프롬프트·이미지 데이터를 미리 받아 둔다 ── */
self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return Promise.all(
        PRECACHE_PATHS.map(function (path) {
          var url = scopedUrl(path);
          // HTTP 캐시가 아니라 서버에서 새로 받아 캐시에 넣는다
          var req = new Request(url, { cache: "reload" });
          return fetch(req).then(function (res) {
            if (!res || !res.ok) {
              throw new Error("precache failed: " + url + " (" + (res && res.status) + ")");
            }
            return cache.put(url, res);
          });
        })
      );
    })
  );
  // 첫 설치 때는 기다리는 서비스워커가 없어 바로 활성화되고,
  // 업데이트 때는 페이지가 SKIP_WAITING 메시지를 보내면 활성화된다.
});

/* ── 활성화: 이전 버전 캐시 정리 + 열려 있는 화면 바로 제어 ── */
self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches
      .keys()
      .then(function (keys) {
        return Promise.all(
          keys
            .filter(function (key) {
              return key.indexOf(CACHE_PREFIX) === 0 && key !== CACHE_NAME;
            })
            .map(function (key) {
              return caches.delete(key);
            })
        );
      })
      .then(function () {
        return self.clients.claim();
      })
  );
});

/* ── 페이지에서 새 버전으로 바로 넘어가 달라고 할 때 ── */
self.addEventListener("message", function (event) {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

/* ── 요청 처리 ── */
self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;

  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.href.indexOf(SCOPE) !== 0) return; // 서비스워커 범위 밖은 건드리지 않는다

  // 1) 페이지 이동(HTML): 네트워크 우선 → 오프라인이면 캐시된 index.html
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then(function (res) {
          if (res && res.ok) {
            var copy = res.clone();
            caches.open(CACHE_NAME).then(function (cache) {
              return cache.put(scopedUrl("./index.html"), copy);
            });
          }
          return res;
        })
        .catch(function () {
          return caches.match(scopedUrl("./index.html")).then(function (cached) {
            if (cached) return cached;
            return caches.match(scopedUrl("./")).then(function (rootCached) {
              return rootCached || Response.error();
            });
          });
        })
    );
    return;
  }

  // 2) 정적 파일(JS·CSS·아이콘·manifest): 캐시 우선 → 없으면 네트워크에서 받아 캐시에 저장
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(function (cached) {
      if (cached) return cached;
      return fetch(req).then(function (res) {
        if (res && res.ok && res.type === "basic") {
          var copy = res.clone();
          caches.open(CACHE_NAME).then(function (cache) {
            return cache.put(req, copy);
          });
        }
        return res;
      });
    })
  );
});
