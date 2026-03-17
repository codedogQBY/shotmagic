import { PlatformPreset } from "@/types/platform";

export const platforms: PlatformPreset[] = [
  {
    id: "appStoreIPhone69",
    name: "App Store (6.9\")",
    nameKey: "platforms.appStoreIPhone69",
    width: 1320,
    height: 2868,
    format: "png",
    category: "appStore",
  },
  {
    id: "appStoreIPhone67",
    name: "App Store (6.7\")",
    nameKey: "platforms.appStoreIPhone67",
    width: 1290,
    height: 2796,
    format: "png",
    category: "appStore",
  },
  {
    id: "appStoreIPad",
    name: "App Store (iPad)",
    nameKey: "platforms.appStoreIPad",
    width: 2064,
    height: 2752,
    format: "png",
    category: "appStore",
  },
  {
    id: "googlePlayPhone",
    name: "Google Play",
    nameKey: "platforms.googlePlayPhone",
    width: 1080,
    height: 1920,
    format: "png",
    category: "googlePlay",
  },
  {
    id: "googlePlayFeature",
    name: "Google Play Feature",
    nameKey: "platforms.googlePlayFeature",
    width: 1024,
    height: 500,
    format: "png",
    category: "googlePlay",
  },
  {
    id: "productHunt",
    name: "Product Hunt",
    nameKey: "platforms.productHunt",
    width: 1270,
    height: 760,
    format: "png",
    category: "social",
  },
  {
    id: "twitterX",
    name: "Twitter / X",
    nameKey: "platforms.twitterX",
    width: 1200,
    height: 675,
    format: "png",
    category: "social",
  },
  {
    id: "twitterCard",
    name: "Twitter Card",
    nameKey: "platforms.twitterCard",
    width: 1200,
    height: 628,
    format: "png",
    category: "social",
  },
  {
    id: "instagramFeed",
    name: "Instagram Feed",
    nameKey: "platforms.instagramFeed",
    width: 1080,
    height: 1350,
    format: "png",
    category: "social",
  },
  {
    id: "instagramStory",
    name: "Instagram Story",
    nameKey: "platforms.instagramStory",
    width: 1080,
    height: 1920,
    format: "png",
    category: "social",
  },
  {
    id: "xiaohongshu",
    name: "小红书",
    nameKey: "platforms.xiaohongshu",
    width: 1242,
    height: 1660,
    format: "png",
    category: "social",
  },
  {
    id: "githubOG",
    name: "GitHub OG",
    nameKey: "platforms.githubOG",
    width: 1280,
    height: 640,
    format: "png",
    category: "web",
  },
];

export function getPlatform(id: string): PlatformPreset | undefined {
  return platforms.find((p) => p.id === id);
}

export function getPlatformsByCategory(
  category: PlatformPreset["category"]
): PlatformPreset[] {
  return platforms.filter((p) => p.category === category);
}
