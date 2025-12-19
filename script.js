const toggle = document.getElementById("menu-toggle");
const menu = document.getElementById("menu-list");

toggle.onclick = () => {
    menu.classList.toggle("show");
};

window.addEventListener("scroll", () => {
    document.querySelector("nav").classList.toggle("scrolled", window.scrollY > 20);
});

function openFasilitas(id) {
    const modal = document.getElementById("fasilitasModal");

    const data = {
        f1: {
            title: "Area Camping",
            img: "asset/area camp.jpg",
            desc: "Area luas untuk mendirikan tenda dengan pemandangan Ranu Kumbolo yang sangat indah. Banyak pendaki bermalam di sini sambil menikmati udara pegunungan."
        },
        f2: {
            title: "Sumber Mata Air",
            img: "asset/sumbermataair.jpg",
            desc: "Sumber mata air alami yang sangat jernih dan menjadi tempat para pendaki mengambil persediaan air minum."
        },
        f3: {
            title: "Pos Pendakian",
            img: "asset/pos pendakian.jpg",
            desc: "Pos utama untuk registrasi pendakian, pengecekan logistik, serta informasi rute menuju puncak Mahameru."
        },
        f4: {
            title: "Spot Foto",
            img: "asset/spotfoto.jpg",
            desc: "Tempat foto favorit pendaki dengan latar belakang danau, bukit hijau, dan langit biru yang sangat eksotis."
        }
    };

    document.getElementById("modal-title").innerText = data[id].title;
    document.getElementById("modal-img").src = data[id].img;
    document.getElementById("modal-desc").innerText = data[id].desc;

    modal.style.display = "flex";
}

function closeFasilitas() {
    document.getElementById("fasilitasModal").style.display = "none";
}

// Klik luar modal untuk menutup
window.onclick = function(e) {
    let modal = document.getElementById("fasilitasModal");
    if (e.target === modal) {
        modal.style.display = "none";
    }
};
