import { onRequest, type Env as EnquiryEnv } from '../functions/api/enquiry';

export interface WorkerEnv extends EnquiryEnv {
  ASSETS: {
    fetch(request: Request | string, init?: RequestInit): Promise<Response>;
  };
}

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/enquiry' || url.pathname === '/api/enquiry/') {
      return onRequest({ request, env });
    }

    return env.ASSETS.fetch(request);
  },
};
