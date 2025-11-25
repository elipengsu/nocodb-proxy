export async function onRequest(request) {
  const targetUrl = "https://nocodb.pengsu.us" + new URL(request.url).pathname + new URL(request.url).search;

  const response = await fetch(targetUrl, {
    method: request.method,
    headers: request.headers,
    body: request.body
  });

  const newHeaders = new Headers(response.headers);
  newHeaders.delete("x-frame-options");
  newHeaders.delete("content-security-policy");

  return new Response(response.body, {
    status: response.status,
    headers: newHeaders
  });
}
