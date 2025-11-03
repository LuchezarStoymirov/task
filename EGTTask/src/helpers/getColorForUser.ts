const COLORS = ["#DCE775", "#FFD54F", "#4FC3F7", "#BA68C8"];

function getColorForUser(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % COLORS.length;
  return COLORS[index];
}

export default getColorForUser;