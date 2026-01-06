{{flutter_js}}
{{flutter_build_config}}
{{ if eq .Env.MODE "embedded" }}
_flutter.loader.load({
  serviceWorkerSettings: {
    serviceWorkerVersion: {{flutter_service_worker_version}},
    serviceWorkerUrl: "/platform/admin-tool/flutter_service_worker.js",
  },
  config: {
    assetBase: '/platform/admin-tool/',
    hostElement: document.getElementById('platform-admin-tool'),
    entryPointBaseUrl: '/platform/admin-tool/',
  },
});
{{ else }}
_flutter.loader.load({
  serviceWorkerSettings: {
    serviceWorkerVersion: {{flutter_service_worker_version}}
  }
});
{{ end }}