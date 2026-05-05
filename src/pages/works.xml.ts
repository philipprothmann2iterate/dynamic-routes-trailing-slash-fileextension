// /works.xml -> 200
// /works.xml/ -> 404
export const GET = async (): Promise<Response> => {
  return new Response('here it has no trailing slash');
};
