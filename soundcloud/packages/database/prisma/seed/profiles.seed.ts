import { PrismaClient } from "@prisma/client";

export async function seedProfiles(prisma: PrismaClient) {
  console.log("🧩 Seeding profiles...");

  await prisma.profile.createMany({
    data: [
      {
        id: "profile_artist1",
        userId: "user_artist1",
        bio: "Electronic artist with dreamy synth vibes.",
        location: "Tokyo, Japan",
      },
      {
        id: "profile_artist2",
        userId: "user_artist2",
        bio: "Producer mixing chill and lo-fi beats.",
        location: "Berlin, Germany",
      },
      {
        id: "profile_listener_01",
        userId: "user_listener_01",
        bio: "Hay nghe nhạc khi đi cà phê.",
        location: "Hà Nội",
      },
      {
        id: "profile_listener_02",
        userId: "user_listener_02",
        bio: "Playlist luôn có một chút indie.",
        location: "Đà Nẵng",
      },
      {
        id: "profile_listener_03",
        userId: "user_listener_03",
        bio: "Tìm nhạc mới mỗi ngày.",
        location: "TP. Hồ Chí Minh",
      },
      {
        id: "profile_listener_04",
        userId: "user_listener_04",
        bio: "Nghe beat khi học và làm việc.",
        location: "Cần Thơ",
      },
      {
        id: "profile_listener_05",
        userId: "user_listener_05",
        bio: "Thích nhạc acoustic và lo-fi.",
        location: "Huế",
      },
      {
        id: "profile_listener_06",
        userId: "user_listener_06",
        bio: "Một bài hay có thể cứu cả ngày.",
        location: "Hải Phòng",
      },
      {
        id: "profile_listener_07",
        userId: "user_listener_07",
        bio: "Nghe nhạc trước khi ngủ.",
        location: "Đà Lạt",
      },
      {
        id: "profile_listener_08",
        userId: "user_listener_08",
        bio: "Thích chia sẻ nhạc hay với bạn bè.",
        location: "Nha Trang",
      },
      {
        id: "profile_listener_09",
        userId: "user_listener_09",
        bio: "Đang tìm nhạc cho chuyến đi sắp tới.",
        location: "Vũng Tàu",
      },
      {
        id: "profile_listener_10",
        userId: "user_listener_10",
        bio: "Playlist hợp với mọi tâm trạng.",
        location: "Quy Nhơn",
      },
      {
        id: "profile_listener_11",
        userId: "user_listener_11",
        bio: "Một người nghe nhạc chậm.",
        location: "Biên Hòa",
      },
      {
        id: "profile_listener_12",
        userId: "user_listener_12",
        bio: "Luôn mở đầu ngày bằng một bản nhạc.",
        location: "Vinh",
      },
    ],
    skipDuplicates: true,
  });
}
