/**
 * fetchModel - Fetch a model from the web server.
 *
 * @param {string} url      The URL to issue the GET request.
 *
 */
async function fetchModel(url) {
  try {
    const response = await fetch(url);
    return await response.json();
  } catch (e) {
    console.error("Fetch error:", e);
    return null;
  }
}

export default fetchModel;
