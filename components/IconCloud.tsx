import { IconCloud as IconCloudComponent } from "./ui/icon-cloud"

const slugs = [
  // linguagens
  "python",
  "java",
  "cplusplus",
  "lua",
  "csharp",
  "javascript",
  "typescript",
  "luau",
  "go",

  // web
  "html5",
  "css3",
  "react",
  "nextdotjs",
  "django",
  "nodedotjs",

  // game dev
  "unity",
  "robloxstudio",

  // ferramentas
  "git",
  "github",
  "visualstudiocode",

  // extras úteis
  "linux",
  "ubuntu",
  "raspberrypi",
]

export function IconCloud() {
  const images = slugs.map(
    (slug) => `https://cdn.simpleicons.org/${slug}/${slug}`
  )

   return (
    <div className="relative flex size-full items-center justify-center overflow-hidden">
      <IconCloudComponent images={images} />
    </div>
  )
}