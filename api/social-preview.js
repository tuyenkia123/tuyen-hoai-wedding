const previewImage = 'https://raw.githubusercontent.com/tuyenkia123/tuyen-hoai-wedding/main/public/media/wedding/share-preview-garden-v2.jpg';

const pageBySide = {
  'nha-trai': {
    title: 'THIỆP MỜI CƯỚI VĂN TUYỂN & HOÀNG HOÀI',
    alt: 'Văn Tuyển & Hoàng Hoài',
  },
  'nha-gai': {
    title: 'THIỆP MỜI CƯỚI HOÀNG HOÀI & VĂN TUYỂN',
    alt: 'Hoàng Hoài & Văn Tuyển',
  },
};

function escapeHtml(value) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;');
}

module.exports = function socialPreview(req, res) {
  const side = req.query.side === 'nha-gai' ? 'nha-gai' : 'nha-trai';
  const page = pageBySide[side];
  const pageUrl = `https://www.tuyen-hoai-airlines.online/${side}`;
  const title = escapeHtml(page.title);
  const alt = escapeHtml(page.alt);

  const html = `<!doctype html>
<html lang="vi">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="robots" content="index,follow">
  <title>${title}</title>
  <meta name="description" content="Trân trọng kính mời Quý vị &amp; Gia đình">
  <link rel="canonical" href="${pageUrl}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${pageUrl}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="Trân trọng kính mời Quý vị &amp; Gia đình">
  <meta property="og:image" content="${previewImage}">
  <meta property="og:image:url" content="${previewImage}">
  <meta property="og:image:secure_url" content="${previewImage}">
  <meta property="og:image:type" content="image/jpeg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${alt}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="Trân trọng kính mời Quý vị &amp; Gia đình">
  <meta name="twitter:image" content="${previewImage}">
</head>
<body></body>
</html>`;

  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  // Let Meta retain the generated card, but prevent Vercel's edge cache from
  // turning later Range requests into 206 Partial Content.
  res.setHeader('Cache-Control', 'public, max-age=300, must-revalidate');
  res.setHeader('CDN-Cache-Control', 'no-store');
  res.setHeader('Vercel-CDN-Cache-Control', 'no-store');
  res.setHeader('Accept-Ranges', 'none');
  res.setHeader('X-Robots-Tag', 'all');
  res.setHeader('Content-Length', Buffer.byteLength(html));
  res.end(html);
};
