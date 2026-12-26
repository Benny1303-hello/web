// The site-wide announcement popup (components/AnnouncementPopup.js), usually
// mirroring a post on the TTC Facebook page. To publish a new one, replace this
// object: give it a NEW `id` (visitors who closed the previous one will then see
// it), set the window it should show in, and drop the artwork in
// public/announcements/. Set `announcement` to null to show nothing.
//
// Times carry the +07:00 offset so the window opens and closes on Vietnam
// time regardless of the visitor's own time zone.
export const announcement = {
  id: 'nghi-tet-duong-lich-2027',
  startsAt: '2026-12-26T00:00:00+07:00',
  endsAt: '2027-01-04T00:00:00+07:00',
  // The notice's post on the TTC fanpage. Without a post yet, use the fanpage
  // link (site.facebook); null hides the button.
  facebookUrl:
    'https://www.facebook.com/permalink.php?story_fbid=pfbid02JyDEFSqaFNjLuPJdudFZph4hbjNrqNvsTX5pKa2AxbZUFfidnJQUauZgPHnqfYqsl&id=100054594212925',
  // The artwork's text is Vietnamese, so it's only shown in that language;
  // other languages get `content` as plain text.
  image: {
    src: '/announcements/nghi-tet-duong-lich-2027.jpg',
    width: 1080,
    height: 1350,
    language: 'vi',
  },
  content: {
    vi: {
      title: 'Thông báo lịch nghỉ Tết Dương lịch 01/01/2027',
      lines: [
        'Kính gửi Quý Khách hàng, Quý Đối tác,',
        'TTC-Infotech trân trọng thông báo lịch nghỉ Tết Dương lịch:',
        'Nghỉ Tết: Thứ Sáu, 01/01/2027',
        'Làm việc trở lại: Thứ Hai, 04/01/2027',
        'Kính mong Quý Khách hàng, Quý Đối tác sắp xếp kế hoạch giao dịch và yêu cầu dịch vụ phù hợp với lịch nghỉ nêu trên.',
        'Chúc mừng năm mới! Kính chúc Quý Khách hàng, Quý Đối tác cùng gia đình năm 2027 an khang, thịnh vượng và vạn sự như ý!',
      ],
    },
    en: {
      title: 'Holiday notice: New Year’s Day, 1 January 2027',
      lines: [
        'Dear valued Customers and Partners,',
        'TTC-Infotech would like to announce our New Year holiday schedule:',
        'Closed: Friday, 1 January 2027',
        'Back to work: Monday, 4 January 2027',
        'Please plan your orders and service requests around these dates.',
        'Happy New Year! Wishing you and your families a healthy, prosperous and successful 2027!',
      ],
    },
  },
};
