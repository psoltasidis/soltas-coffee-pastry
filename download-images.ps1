New-Item -ItemType Directory -Force -Path "images" | Out-Null

$photos = @{
  "images/storefront.png"            = "https://primary.jwwb.nl/public/z/l/m/temp-xhnoitsfmjymmevgdgwj/screenshot_20251225-192546-high-n30q7o.png"
  "images/cappuccino.jpg"            = "https://primary.jwwb.nl/pexels/29/29460804.jpeg?enable-io=true&enable=upscale&fit=bounds&width=1200"
  "images/sokolatopita.jpg"          = "https://primary.jwwb.nl/pexels/17/17653570.jpeg?enable-io=true&enable=upscale&fit=bounds&width=1200"
  "images/macarons.jpg"              = "https://primary.jwwb.nl/pexels/78/783277.jpeg?enable-io=true&enable=upscale&fit=bounds&width=1200"
  "images/coffee-pastry-ring.jpg"    = "https://primary.jwwb.nl/pexels/11/11858666.jpeg?enable-io=true&enable=upscale&fit=bounds&width=1200"
  "images/gift-cake-box.png"         = "https://primary.jwwb.nl/public/z/l/m/temp-xhnoitsfmjymmevgdgwj/screenshot_20251225-210256-standard.png"
  "images/macaron-birthday-cake.png" = "https://primary.jwwb.nl/public/z/l/m/temp-xhnoitsfmjymmevgdgwj/screenshot_20251225-214038-standard.png"
  "images/gallery-small-bites.png"   = "https://primary.jwwb.nl/public/z/l/m/temp-xhnoitsfmjymmevgdgwj/2026-02-02-09_12_13-soltascoffeepastry-datei-explorer-high-y382pt.png"
  "images/gallery-custom-cake.png"   = "https://primary.jwwb.nl/public/z/l/m/temp-xhnoitsfmjymmevgdgwj/screenshot-2026-02-02-091845-high.png?enable-io=true&enable=upscale&fit=bounds&width=1200"
  "images/gallery-kids-cakes.png"    = "https://primary.jwwb.nl/public/z/l/m/temp-xhnoitsfmjymmevgdgwj/screenshot-2026-02-02-092016-high.png?enable-io=true&enable=upscale&fit=bounds&width=1200"
  "images/gallery-festive-cake.png"  = "https://primary.jwwb.nl/public/z/l/m/temp-xhnoitsfmjymmevgdgwj/screenshot-2026-02-02-092107-high.png?enable-io=true&enable=upscale&fit=bounds&width=1200"
  "images/gallery-freshness.png"     = "https://primary.jwwb.nl/public/z/l/m/temp-xhnoitsfmjymmevgdgwj/screenshot-2026-02-02-092157-high.png?enable-io=true&enable=upscale&fit=bounds&width=1200"
}

foreach ($dest in $photos.Keys) {
  Write-Host "Downloading $dest ..."
  Invoke-WebRequest -Uri $photos[$dest] -OutFile $dest
}
Write-Host "Done! All Soltas photos are saved locally in ./images/"
