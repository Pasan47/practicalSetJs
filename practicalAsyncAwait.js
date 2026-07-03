async function getSequentialData() {
  try {
    // Wait for the user
    const userResponse = await fetch(
      "https://jsonplaceholder.typicode.com/users/1",
    );
    const user = await userResponse.json();

    // Now use the user's ID to fetch their specific posts
    const postsResponse = await fetch(
      `https://jsonplaceholder.typicode.com/posts?userId=${user.id}`,
    );
    const posts = await postsResponse.json();

    console.log(`User: ${user.name}, Posts count: ${posts.length}`);
  } catch (error) {
    console.error("Error in sequence:", error);
  }
}
