// /en/doesnotwork.xml -> 404
// /en/doesnotwork.xml -> 200
export const GET = async (): Promise<Response> => {
  return new Response('with dynamic routes a trailing slash is required');
};
