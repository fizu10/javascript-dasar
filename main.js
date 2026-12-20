// let usia = 30;
// let nama = "Sudes";
// let tb = 160.1;
// let bb;
// let pacar = 0

// bb = 60;

// // alert("Nama anda adalah " + nama + " dan usia anda adalah " + usia);
// // alert("Tinggi badan anda " + tb);

// if(pacar == null){
//     pacar = "belum punya"
// }else {
//     pacar = "sudah punya"
// };

// // switch(pacar) {
// //     case 1:
// //         pacar = "punya 1 aja"
// //     break
// //     case 0:
// //         pacar = "belum punya"
// //     break
// //     default:
// //         pacar = "punya banyak"
// //     break
// // }

// let saldoAwal = 5000000
// let saldoTambahan = 8000000
// let hutang = 3000000
// const saldoAkhir = saldoAwal+saldoTambahan-hutang;

// alert(`Nama saya ${nama}, usia saya ${usia}, tb saya ${tb} cm, bb saya ${bb} kg, dan pacar ${pacar}.`)

// alert(`Saldo awal saya adalah Rp ${saldoAwal}, dan saldo tambahan yang akan saya miliki adalah Rp${saldoTambahan}. Jadi total saldo yang akan saya miliki adalah Rp ${saldoAkhir}.`)

//  let namaGuru = ["jodi", "bunga", "albert"]

// namaGuru.push("siska", "riki")
// namaGuru.shift()
// namaGuru.pop()

// let namaTeman = []

// namaTeman[0] = "revan" 

// alert(namaGuru)
// alert(namaTeman)

// for (let i = 0; i <= namaGuru.length - 1; i = i+1){
//     console.log(namaGuru[i])
// }

// let j = 1

// while(j < 5){
//     console.log("sudes")
//     j++
// }

// let i = 10

// do{
//     console.log("fizh")
//     i++
// }while (i < 5)

// let saldoAkhir = prompt("Masukkan saldo akhir anda:")
// alert(`Saldo akhir anda adalah Rp.${saldoAkhir}.`)

// let hari = new Date().getDay()

// console.log(hari)

// switch(hari){
//     case 1:
//         hari = "senin"
//     break
//     case 2:
//         hari = "Selasa"
//     break
//     case 3:
//         hari = "Rabu"
//     break
//     case 4:
//         hari = "Kamis"
//     break
//     case 5:
//         hari = "Jumat"
//     break
//     case 6:
//         hari = "Sabtu"
//     break
//     case 0:
//         hari = "Minggu"
//     break
//     default:
//         hari = "error"
//     break
// }

// alert(`Sekarang adalah hari ${hari}.`)

// function addName(fullName){
//     return fullName;
// }

// const sum1 = new Function("x", "y", "console.log(x+y)")

// function sum2(x, y){
//     console.log(x+y)
// }

// const sum3 = (x,y) => {
//     console.log(x+y)
// }

// sum1(2, 3)
// sum2(2, 3)
// sum3(2, 3)

// function kalkulator(tanda, x,y){
//     if(tanda == 1){
//         console.log(x*y/2)
//     }else if(tanda == 2){
//         console.log(x*y)
//     }else {
//         console.log(x*y)
//     }
// }

// function lingkaran(x){
//     console.log(~~(Math.PI*x**2))
// }

// kalkulator(1,3,3)
// kalkulator(2,3,3)
// kalkulator(3,3,3)
// lingkaran(7)

// const gaji = (nama, gajiH, hari) => {
//     result = gajiH*hari
//     kata = `${nama} mendapatkan gaji ${result}.`
//     return kata;
// }

// alert(gaji("sugeng",20000,22))

// const x = [3,5,12];
// let sum = 0
// for(i = 0; i<x.length; i++){
//     sum = x[i]+sum
// }
// alert(sum)

// const pacarSaya = ["siska", "angel", "sinta"]

// // for (let pacar in pacarSaya){
// //     console.log(pacar)
// // }

// // for (let pacar of pacarSaya){
// //     console.log(pacar)
// // }

// pacarSaya.forEach((pacar, index) => {
//     console.log(pacar, index)
// });

// pacarSaya.map((pacar, index) => {
//     console.log(pacar, index)
// });

// var arr = ["hai","apa","kabar","kamu"]
// console.log(arr)

// var arraku = []
// arraku[0] = "hai"
// arraku[1] = "kamu"
// arraku[2] = "kita"

// console.log(arraku)

// const arrkita = new Array("hai","kamu","kita")
// console.log(arrkita)

// const arrkita2 = new Array()
// arrkita2[0] = "sudes" 
// console.log(arrkita2)

// const hai = arr.includes("hai")
// const phai = arr.indexOf("kabar")
// const kau = arr.includes("kau")
// console.log(hai)
// console.log(`posisi nya ada di index ${phai}`)
// console.log(kau)

// const arrAwal = arr.shift()
// const arrAkhir = arr.pop()
// console.log(arrAkhir)
// console.log(arrAwal)
// console.log(arr)

// const arr = []

// arr['sudes'] = 'programmer'
// arr['sudes2'] = 'investor'
// arr['sudes3'] = 'youtuber'

// console.log(arr)
// console.log(arr["sudes2"])

var arrayku = [1,2,3,4,5]
var arraymu = [5,4,3,2,1]
var arraydia = [...arrayku]

arraydia[0] = 3

console.log(arrayku)
console.log(arraydia)
console.log(arraymu)

var mergeArray = arrayku.concat(arraymu)
console.log(mergeArray)

for (list of mergeArray){
    console.log(list)
}

