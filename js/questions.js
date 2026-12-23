
/* =========================================
   BELAJARPAS — QUIZ QUESTIONS
   ========================================= */

/*
 * Setiap pertanyaan memiliki tiga pilihan:
 * - visual
 * - auditory
 * - kinesthetic
 *
 * Setiap pilihan memberikan satu poin
 * kepada kategori yang dipilih pengguna.
 */

const quizQuestions = [

    // QUESTION 1
    {
        question: "Ketika mempelajari materi baru, cara apa yang paling kamu sukai?",

        options: [
            {
                text: "Melihat diagram, gambar, atau ilustrasi yang menjelaskan materi.",
                category: "visual"
            },
            {
                text: "Mendengarkan penjelasan dari guru, dosen, atau orang lain.",
                category: "auditory"
            },
            {
                text: "Mencoba langsung melalui praktik atau kegiatan sederhana.",
                category: "kinesthetic"
            }
        ]
    },

    // QUESTION 2
    {
        question: "Ketika ingin mengingat informasi penting, apa yang biasanya kamu lakukan?",

        options: [
            {
                text: "Membuat catatan dengan warna, simbol, atau mind map.",
                category: "visual"
            },
            {
                text: "Mengulang informasi dengan mengucapkannya atau mendengarkannya.",
                category: "auditory"
            },
            {
                text: "Menuliskan kembali atau melakukan aktivitas yang berkaitan dengan informasi tersebut.",
                category: "kinesthetic"
            }
        ]
    },

    // QUESTION 3
    {
        question: "Ketika guru atau dosen menjelaskan materi yang cukup rumit, apa yang paling membantumu?",

        options: [
            {
                text: "Melihat contoh gambar, diagram, atau ilustrasi di layar.",
                category: "visual"
            },
            {
                text: "Mendengarkan penjelasan secara langsung dan bertanya jawab.",
                category: "auditory"
            },
            {
                text: "Mencoba contoh soal atau melakukan demonstrasi secara langsung.",
                category: "kinesthetic"
            }
        ]
    },

    // QUESTION 4
    {
        question: "Saat mempersiapkan diri untuk menghadapi ujian, bagaimana biasanya kamu belajar?",

        options: [
            {
                text: "Membaca rangkuman, melihat diagram, dan menandai bagian penting dengan warna.",
                category: "visual"
            },
            {
                text: "Mendengarkan rekaman materi atau berdiskusi dengan teman.",
                category: "auditory"
            },
            {
                text: "Mengerjakan banyak latihan soal dan simulasi ujian.",
                category: "kinesthetic"
            }
        ]
    },

    // QUESTION 5
    {
        question: "Ketika menemukan materi yang sulit dipahami, apa yang biasanya kamu lakukan?",

        options: [
            {
                text: "Mencari ilustrasi, infografis, atau video yang memperlihatkan penjelasannya.",
                category: "visual"
            },
            {
                text: "Meminta seseorang menjelaskan materi tersebut dengan kata-kata.",
                category: "auditory"
            },
            {
                text: "Mencoba menyelesaikan contoh kasus atau mempraktikkan materinya.",
                category: "kinesthetic"
            }
        ]
    },

    // QUESTION 6
    {
        question: "Ketika mendapatkan instruksi untuk melakukan sesuatu yang baru, apa yang paling membantumu?",

        options: [
            {
                text: "Melihat panduan tertulis, gambar, atau langkah-langkah yang ditampilkan.",
                category: "visual"
            },
            {
                text: "Mendengarkan seseorang menjelaskan langkah-langkahnya.",
                category: "auditory"
            },
            {
                text: "Langsung mencoba mengikuti instruksi tersebut sambil mempraktikkannya.",
                category: "kinesthetic"
            }
        ]
    },

    // QUESTION 7
    {
        question: "Ketika belajar bersama teman, aktivitas apa yang paling kamu sukai?",

        options: [
            {
                text: "Membuat rangkuman visual, diagram, atau catatan bersama.",
                category: "visual"
            },
            {
                text: "Berdiskusi dan saling menjelaskan materi.",
                category: "auditory"
            },
            {
                text: "Mengerjakan latihan, eksperimen, atau proyek bersama.",
                category: "kinesthetic"
            }
        ]
    },

    // QUESTION 8
    {
        question: "Ketika ingin mempelajari keterampilan baru, seperti menggunakan aplikasi atau alat tertentu, apa yang akan kamu pilih?",

        options: [
            {
                text: "Mengikuti tutorial visual berupa gambar atau video langkah demi langkah.",
                category: "visual"
            },
            {
                text: "Mendengarkan penjelasan atau panduan dari seseorang.",
                category: "auditory"
            },
            {
                text: "Langsung menggunakan aplikasi atau alat tersebut untuk mencoba sendiri.",
                category: "kinesthetic"
            }
        ]
    }

];
