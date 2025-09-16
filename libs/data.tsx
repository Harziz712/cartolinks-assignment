import { ImageSquare, VideoCamera, Sparkle, MagicWand, Pencil, MicrophoneStage, PersonSimpleRun, Brain } from "phosphor-react";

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


export const features = [
  {
    title: "Image",
    description: "Generate images with custom styles in Flux and Ideogram.",
    tag: "New",
    icon: <ImageSquare size={20} weight="duotone" />,
  },
  {
    title: "Video",
    description: "Generate videos with Hailuo, Pika, Runway, Luma, and more.",
    icon: <VideoCamera size={20} weight="duotone" />,
  },
  {
    title: "Realtime",
    description: "Realtime AI rendering on a canvas. Instant feedback loops.",
    icon: <Sparkle size={20} weight="duotone" />,
  },
  {
    title: "Enhancer",
    description: "Upscale and enhance images and videos up to 22K.",
    tag: "New",
    icon: <MagicWand size={20} weight="duotone" />,
  },
  {
    title: "Edit",
    description: "Add objects, change style, or expand photos and generations.",
    tag: "New",
    icon: <Pencil size={20} weight="duotone" />,
  },
  {
    title: "Video Lipsync",
    description: "Lip sync any video to any audio.",
    tag: "New",
    icon: <MicrophoneStage size={20} weight="duotone" />,
  },
  {
    title: "Motion Transfer",
    description: "Transfer motion to images and animate characters.",
    tag: "New",
    icon: <PersonSimpleRun size={20} weight="duotone" />,
  },
  {
    title: "Train",
    description: "Teach Krea to replicate your style, products, or characters.",
    icon: <Brain size={20} weight="duotone" />,
  },
];
