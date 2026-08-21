

export {};

interface ServiceDrawerData {
  title: string;
  description: string;
  fullDescription: string;
  duration: string;
  featured?: boolean;
  image: {
    src: string;
    width: number;
    height: number;
  };
  steps: string[];
}

declare global {
  interface Umami {
    track: {
      (event: string, props?: Record<string, unknown>): void;
      (payload: {
        name: string;
        data?: Record<string, unknown>;
        url?: string;
        title?: string;
        referrer?: string;
        [key: string]: unknown;
      }): void;
      (fn: (props: {
        website: string;
        screen: string;
        language: string;
        title: string;
        hostname: string;
        url: string;
        referrer: string;
        tag?: string;
      }) => Record<string, unknown>): void;
    };
    identify?: (id: string) => void;
  }

  interface Window {
    umami?: Umami;
    openServiceDrawer?: (serviceData: ServiceDrawerData) => void;
  }
}
