// Tham số thuế: sửa ở đây khi luật thay đổi. Tra cứu ngày 24/12/2026.
const THUE={nguong:1e9,tyLeToiDa:{2026:3e9,2027:1e10},giamTNCN:.3,giamTNCNToiDa:1e10,giamGTGT:{2026:.2,2027:0},
nganh:[{ten:'Dịch vụ không bao thầu vật liệu',gtgt:.05,tncn:.02},{ten:'Sản xuất, vận tải, ăn uống',gtgt:.03,tncn:.015},{ten:'Hoạt động khác',gtgt:.02,tncn:.01},{ten:'Bán hàng hóa',gtgt:.01,tncn:.005}]};
function tinhThue(nam,dt,chiPhi,giam){
  const tong=dt.reduce((a,b)=>a+b,0);
  if(tong<=THUE.nguong)return{tong,mien:true,gtgt:0,cach1:0,cach2:0,tongThue:0,chon:0};
  let con=THUE.nguong,gtgt=0,c1=0;
  THUE.nganh.forEach((n,i)=>{const tru=Math.min(dt[i],con);con-=tru;c1+=(dt[i]-tru)*n.tncn;gtgt+=dt[i]*n.gtgt*(giam?1-THUE.giamGTGT[nam]:1)});
  const he=tong<=THUE.giamTNCNToiDa?1-THUE.giamTNCN:1,suat=tong<=3e9?.15:tong<=5e10?.17:.2;
  const cach1=tong<=THUE.tyLeToiDa[nam]?c1*he:null,cach2=Math.max(0,tong-chiPhi)*suat*he;
  const chon=cach1!==null&&cach1<=cach2?1:2;
  return{tong,mien:false,gtgt,cach1,cach2,chon,tongThue:gtgt+(chon===1?cach1:cach2)};
}
if(typeof module!=='undefined')module.exports={tinhThue,THUE};
