// Cloudflare Worker 实现 WebDAV 服务器
import { R2Bucket } from '@cloudflare/workers-types';

// WebDAV 方法实现
const handleRequest = async (request, env) => {
  const { pathname } = new URL(request.url);
  const method = request.method;

  switch (method) {
    case 'GET':
      // 实现 GET 方法
      return handleGet(pathname, env.R2_BUCKET);
    case 'PUT':
      // 实现 PUT 方法
      return handlePut(pathname, request, env.R2_BUCKET);
    case 'DELETE':
      // 实现 DELETE 方法
      return handleDelete(pathname, env.R2_BUCKET);
    case 'PROPFIND':
      // 实现 PROPFIND 方法
      return handlePropFind(pathname, env.R2_BUCKET);
    default:
      return new Response('Method Not Allowed', { status: 405 });
  }
};

// GET 方法实现
const handleGet = async (pathname, bucket) => {
  const object = await bucket.get(pathname);
  if (!object) {
    return new Response('Not Found', { status: 404 });
  }
  return new Response(object.body);
};

// PUT 方法实现
const handlePut = async (pathname, request, bucket) => {
  await bucket.put(pathname, request.body);
  return new Response('OK', { status: 200 });
};

// DELETE 方法实现
const handleDelete = async (pathname, bucket) => {
  await bucket.delete(pathname);
  return new Response('OK', { status: 200 });
};

// PROPFIND 方法实现
const handlePropFind = async (pathname, bucket) => {
  // 返回 WebDAV 属性
  const response = `<?xml version="1.0" encoding="utf-8" ?>
    <d:multistatus xmlns:d="DAV:">
      <d:response>
        <d:href>${pathname}</d:href>
        <d:propstat>
          <d:prop>
            <d:displayname>${pathname}</d:displayname>
          </d:prop>
          <d:status>HTTP/1.1 200 OK</d:status>
        </d:propstat>
      </d:response>
    </d:multistatus>`;
  return new Response(response, {
    headers: { 'Content-Type': 'application/xml' },
  });
};

export default {
  fetch: handleRequest,
};