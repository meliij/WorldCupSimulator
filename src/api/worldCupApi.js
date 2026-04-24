const BASE_URL = "https://cors-anywhere.herokuapp.com/https://development-internship-api.geopostenergy.com";

export async function getTeams() {
  const response = await fetch(`${BASE_URL}/WorldCup/GetAllTeams`, {
    headers: {
      "git-user": "seu_usuario"
    }
  });

  return response.json();
}

export async function sendFinalResult(data) {
  console.log("Enviando:", data);

  await fetch(`${BASE_URL}/WorldCup/FinalResult`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "git-user": "seu_usuario"
    },
    body: JSON.stringify(data)
  });
}