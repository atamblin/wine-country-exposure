import type { NextConfig } from "next";

import { site } from "./src/lib/site";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Short, shareable booking link. Temporary (307) so browsers don't cache it and we can
      // point it at a different Aryeo order form later by changing site.orderUrl.
      { source: "/book", destination: site.orderUrl, permanent: false },
      // The 3D tour page moved when we switched to Realsee. Permanent so Google moves its ranking.
      { source: "/services/matterport-3d-tours", destination: "/services/3d-virtual-tours", permanent: true },
    ];
  },
};

export default nextConfig;
