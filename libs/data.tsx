import { ImageSquare, VideoCamera, Sparkle, MagicWand, Pencil, MicrophoneStage, PersonSimpleRun,  } from "phosphor-react";

  interface Slide {
  title?: string;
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
    // image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop",
    image:"/wan.png",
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
  },
  {
    title: "Avatar Creator",
    subtitle: "Personalized Avatars",
    description: "Generate unique, high-fidelity avatars from a single photo or text prompts. Fully customizable styles and animation-ready exports.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&h=600&fit=crop",
    badge: "BETA"
  },
  {
    title: "Realtime Collab",
    subtitle: "Collaborative Canvas",
    description: "Work together with teammates in real time on a shared AI-powered canvas. Live updates, version history, and instant model feedback.",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop",
    badge: "COLLAB"
  },
  {
    title: "Dataset Builder",
    subtitle: "Curate & Label",
    description: "Easily build and label datasets for training custom models. Automated augmentation, quality checks, and export to common training formats.",
    image: "https://picsum.photos/800/600?random=7",
    badge: "TOOLS"
  },
  {
    title: "Multimodal",
    subtitle: "Search Across Images, Video & Text",
    description: "Find relevant assets instantly using unified embeddings across images, video frames, and text. Supports semantic and visual search with filters.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=600&fit=crop",
    badge: "BETA"
  },
  {
    title: "Secure CI/CD",
    subtitle: "Enterprise-Grade Hosting",
    description: "Deploy models with end-to-end encryption, role-based access, and audit logging. Scalable inference for production workloads.",
    image: "https://images.unsplash.com/photo-1556157382-97eda2d62296?w=800&h=600&fit=crop",
    badge: "ENTERPRISE"
  }
];

  const btnStyle = "flex-shrink-0 w-14 h-14 flex items-center justify-center rounded-md  text-gray-700 dark:text-gray-200";

export const features = [
  {
    title: "Image",
    description: "Generate images with custom styles in Flux and Ideogram.",
    tag: "New",
    icon: <div className={`${btnStyle}  bg-gradient-to-b from-gray-600 to-gray-200` }>
           <ImageSquare size={20} weight="fill"  color="white"/>    
          </div>,
  },
  {
    title: "Video",
    description: "Generate videos with Hailuo, Pika, Runway, Luma, and more.",
    icon: 
        <div className={`${btnStyle} bg-gradient-to-b from-yellow-400 to-yellow-200`}>
        <VideoCamera size={20} weight="fill"  color="white" />
        </div>

  },
  {
    title: "Realtime",
    description: "Realtime AI rendering on a canvas. Instant feedback loops.",
    icon: <div className={`${btnStyle}  bg-gradient-to-b from-blue-400 to-blue-200`}>
    <Sparkle size={20} weight="fill"  color="white" />
    </div>,
  },
  {
    title: "Enhancer",
    description: "Upscale and enhance images and videos up to 22K.",
    tag: "New",
    icon:
    <div className={`${btnStyle} bg-gradient-to-b from-gray-900 to-gray-300`}>

      <MagicWand size={20} weight="fill"  color="white" />
    </div> 
  },
  {
    title: "Edit",
    description: "Add objects, change style, or expand photos and generations.",
    tag: "New",
    icon:<div className={`${btnStyle}  bg-gradient-to-b from-purple-800 to-purple-200`}>

      <Pencil size={20} weight="fill"  color="white" />
    </div>
  },
  {
    title: "Video Lipsync",
    description: "Lip sync any video to any audio.",
    tag: "New",
    icon:
    <div className={`${btnStyle}  bg-gradient-to-b from-teal-800 to-teal-200`}>

      <MicrophoneStage size={20} weight="fill"  color="white" />
    </div>
  },
  {
    title: "Motion Transfer",
    description: "Transfer motion to images and animate characters.",
    tag: "New",
    icon: <div className={`${btnStyle} bg-black`}>

      <PersonSimpleRun size={20} weight="fill"  color="white" />
    </div>
  },
  {
    title: "Train",
    description: "Teach Krea to replicate your style, products, or characters.",
    icon:<div className={`${btnStyle}`}>
        <img src="/train.png" alt={"train"} />
      {/* <Brain size={20} weight="fill"  color="white" />, */}
    </div>
  },
];
