  interface Slide {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  badge?: string;
}

  
 export const slides: Slide[] = [
    {
      title: "WAN 2.2",
      subtitle: "WAN 2.2 Image generation",
      description: "Generate complex images with the brand new and powerful WAN 2.2 model. Exceptional prompt adherence and ultra-realistic textures.",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop",
      badge: "NEW MAGIC MODEL"
    },
    {
      title: "Open Source",
      subtitle: "FLUX.1 Krea",
      description: "We're making the weights to our FLUX.1 Krea model open source. Download and run our model weights, read the technical report, or generate with it for free.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
      badge: "OPEN MODEL"
    },
    {
      title: "AI Studio",
      subtitle: "Creative AI Platform",
      description: "Unleash your creativity with our comprehensive AI studio. Create, edit, and enhance content with state-of-the-art AI models.",
      image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&h=600&fit=crop",
      badge: "CREATIVE SUITE"
    },
    {
      title: "Video AI",
      subtitle: "Next-Gen Video Generation",
      description: "Transform ideas into stunning videos with our advanced AI video generation technology. Perfect for content creators and businesses.",
      image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&h=600&fit=crop",
      badge: "VIDEO AI"
    }
  ];  