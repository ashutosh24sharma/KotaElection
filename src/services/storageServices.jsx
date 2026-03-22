export const saveVotes = (votes) => {
  localStorage.setItem('kota_votes', JSON.stringify(votes))
}

export const loadVotes = () => {
  const data = localStorage.getItem('kota_votes')
  return data ? JSON.parse(data) : null
}

export const clearVotes = () => {
  localStorage.removeItem('kota_votes')
}