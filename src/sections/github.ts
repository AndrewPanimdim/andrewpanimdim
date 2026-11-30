
export async function setupGitHubprofile(
  target: string = "#github"
): Promise<void> {
  const container = document.querySelector<HTMLElement>(target);

  if (!container) return;

  try {
    const response = await fetch(
      "https://api.github.com/users/AndrewPanimdim"
    );

    if (!response.ok) {
      throw new Error("Failed to fetch GitHub profile.");
    }

    const profile: { avatar_url: string } = await response.json();

    container.innerHTML = `
      <img
        src="${profile.avatar_url}"
        alt="Andrew Panimdim GitHub Profile"
        id="github-avatar"
      />
    `;
  } catch (error) {
    console.error("GitHub avatar error:", error);
  }
}
