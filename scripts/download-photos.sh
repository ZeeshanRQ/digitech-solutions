#!/usr/bin/env bash
# Stock images only — hero/about AI assets are committed under public/images (see CREDITS.md).
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
IMG="$ROOT/public/images"

fetch() {
  local url="$1" out="$2"
  curl -fsSL "$url" -o "$out"
  echo "saved $out"
}

mkdir -p "$IMG"/{sections,services,blog,cases}

fetch "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&h=700&fit=crop&q=82&fm=webp" "$IMG/sections/why-us-team.webp"
fetch "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=700&fit=crop&q=82&fm=webp" "$IMG/sections/process-workspace.webp"

fetch "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=533&fit=crop&q=82&fm=webp" "$IMG/services/digital-marketing.webp"
fetch "https://images.unsplash.com/photo-1611162617474-5b21e939e113?w=800&h=533&fit=crop&q=82&fm=webp" "$IMG/services/social-media.webp"
fetch "https://images.unsplash.com/photo-1432888622747-0eb33fd77392?w=800&h=533&fit=crop&q=82&fm=webp" "$IMG/services/seo.webp"
fetch "https://images.pexels.com/photos/6802040/pexels-photo-6802040.jpeg?auto=compress&cs=tinysrgb&w=800&h=533&fit=crop" "$IMG/services/website-design.webp"
fetch "https://images.pexels.com/photos/6801874/pexels-photo-6801874.jpeg?auto=compress&cs=tinysrgb&w=800&h=533&fit=crop" "$IMG/services/branding.webp"
fetch "https://images.unsplash.com/photo-1626785774573-4b799bcad2b6?w=800&h=533&fit=crop&q=82&fm=webp" "$IMG/services/graphic-design.webp"
fetch "https://images.unsplash.com/photo-1455390572263-0448deaecc1f?w=800&h=533&fit=crop&q=82&fm=webp" "$IMG/services/content-writing.webp"
fetch "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=533&fit=crop&q=82&fm=webp" "$IMG/services/custom-apps.webp"
fetch "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=533&fit=crop&q=82&fm=webp" "$IMG/services/qa-automation.webp"
fetch "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=533&fit=crop&q=82&fm=webp" "$IMG/services/ai-chatbots.webp"
fetch "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=533&fit=crop&q=82&fm=webp" "$IMG/services/api-backend.webp"

fetch "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1200&h=630&fit=crop&q=82&fm=webp" "$IMG/blog/local-seo-cover.webp"
fetch "https://images.unsplash.com/photo-1519389950473-47ba0277781b?w=1200&h=630&fit=crop&q=82&fm=webp" "$IMG/blog/website-essentials-cover.webp"

fetch "https://images.unsplash.com/photo-1540575467064-4a9524192710?w=1200&h=675&fit=crop&q=82&fm=webp" "$IMG/cases/taaq-exhibition.webp"
fetch "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=675&fit=crop&q=82&fm=webp" "$IMG/cases/placeholder-retail.webp"
fetch "https://images.pexels.com/photos/5473369/pexels-photo-5473369.jpeg?auto=compress&cs=tinysrgb&w=1200&h=675&fit=crop" "$IMG/cases/placeholder-saas.webp"