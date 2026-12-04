// Illustrative proportions only. Replace with surveyed dimensions as evidence arrives.
export const modelConfig = {
  revision: 12,
  roofDetails: { eaveEnds: 'plain-round', solarPanel: false },
  leftFacade: { bayCount: 5, bayPattern: ['hẹp','rộng','cửa giữa','rộng','hẹp'], source: 'Ảnh mặt trái người dùng cung cấp', dimensionsSurveyed: false },
  interior: { width: 16.2, depth: 12.2, fieldOfView: 76, sideEntry: 'left', scaleModelFacingSideEntry: true, dimensionsSurveyed: false },
  grounds: { width: 28, depth: 28, frontFenceZ: 12.2, vehicleScale: .75 },
  title: 'Nhà truyền thống Thủ Dầu Một',
  signLines: ['NHÀ TRUYỀN THỐNG', 'THỦ DẦU MỘT'],
  roofs: [
    { name: 'Mái hành lang', width: 17.2, depth: 13, height: 5.2, rise: 1.65 },
    { name: 'Mái tầng trên', width: 13.3, depth: 9.8, height: 9.24, rise: 1.85 }
  ],
  tile: { width: .24, length: .38, radius: .055 },
  evidence: { front: 'Theo ảnh tham khảo', sides: 'Phối dựng từ ảnh góc', rear: 'Phỏng dựng, cần ảnh xác minh' }
};
