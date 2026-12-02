const semestersToFetch = ["114-2", "114-1"]; 
const API_BASE = "https://script.google.com/macros/s/AKfycbzDalP5lEBupmQZwUNqDFBOMWkmQ0L01wcu29zTipipynIhaXewW7p4wMXzw8zGu641/exec?semester=";

const homeContainer = document.getElementById("homepage-top-movies");

async function loadAllTopMovies() {
    if (!homeContainer) return;
    homeContainer.innerHTML = "<h2 style='color: black; text-align: center; padding: 50px;'>載入中...</h2>";
    
    let finalHtml = "";
    for (const sem of semestersToFetch) {
        try {
            const response = await fetch(API_BASE + sem);
            const data = await response.json();
            if (data.error) {
                console.error(`${sem} 讀取錯誤:`, data.error);
                continue; 
            }

            const top3Movies = data
                .filter(movie => movie.rank === 1 || movie.rank === 2 || movie.rank === 3)
                .sort((a, b) => a.rank - b.rank);

            if (top3Movies.length > 0) {
                finalHtml += `
                    <div class="row">
                        <h2>${sem} TOP3 微電影</h2>
                        <div class="netflix-row">
                `;
                
                top3Movies.forEach(movie => {
                    const cleanId = movie.id.trim();
                    const ytImgUrl = `https://img.youtube.com/vi/${cleanId}/hqdefault.jpg`;
                    const ytVideoUrl = `https://www.youtube.com/watch?v=${cleanId}`;
                    
                    let rankHtml = "";
                    if (movie.rank === 1) rankHtml = `<img src="ranking01.png" class="rank-img">`;
                    else if (movie.rank === 2) rankHtml = `<img src="ranking02.png" class="rank-img">`;
                    else if (movie.rank === 3) rankHtml = `<img src="ranking03.png" class="rank-img">`;

                    finalHtml += `
                        <div class="movie-card">
                            ${rankHtml}
                            <a href="${ytVideoUrl}" target="_blank">
                                <div class="poster">
                                    <img src="${ytImgUrl}" alt="${movie.title}" onerror="this.closest('.movie-card').style.display='none';">
                                </div>
                            </a>
                            <div class="movie-info">
                                <strong>${movie.title}</strong><br>
                                學生姓名: ${movie.student || "無"}<br>
                                指導老師: ${movie.teacher || "無"}
                            </div>
                        </div>
                    `;
                });
                
                finalHtml += `</div></div>`; 
            }
        } catch (err) {
            console.error(`${sem} 連線失敗:`, err);
        }
    }
    
    homeContainer.innerHTML = finalHtml;
}

loadAllTopMovies();

const browseBtn = document.querySelector(".boton-elegante");
if (browseBtn) {
    browseBtn.addEventListener("click", function() {
        window.scrollBy({ top: 600, left: 0, behavior: "smooth" });
    });
}