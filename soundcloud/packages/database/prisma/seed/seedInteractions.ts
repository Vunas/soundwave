import { PrismaClient } from "@prisma/client";

export async function seedInteractions(prisma: PrismaClient) {
  console.log("🎵 Seeding user interactions and listening activity...");

  // -----------------------------
  // 1. LIKE
  // -----------------------------
  await prisma.like.createMany({
    data: [
      {
        id: "like_1",
        userId: "user_fan1",
        trackId: "track_A1",
      },
      {
        id: "like_2",
        userId: "user_fan1",
        trackId: "track_A2",
      },
      {
        id: "like_3",
        userId: "user_artist1",
        trackId: "track_A1",
      },
    ],
    skipDuplicates: true,
  });

  // -----------------------------
  // 2. REPOST
  // -----------------------------
  await prisma.repost.createMany({
    data: [
      {
        id: "repost_1",
        userId: "user_fan1",
        trackId: "track_A1",
      },
      {
        id: "repost_2",
        userId: "user_artist2",
        trackId: "track_A1",
      },
    ],
    skipDuplicates: true,
  });

  // -----------------------------
  // 3. COMMENT
  // -----------------------------
  await prisma.comment.createMany({
    data: [
      {
        id: "comment_1",
        userId: "user_fan1",
        trackId: "track_A1",
        content: "Amazing track! 🔥🔥",
        timestamp: 45,
      },
      {
        id: "comment_2",
        userId: "user_artist2",
        trackId: "track_A1",
        content: "Love this vibe!",
        timestamp: 120,
      },
    ],
    skipDuplicates: true,
  });

  // -----------------------------
  // 4. FOLLOW
  // -----------------------------
  await prisma.follow.createMany({
    data: [
      {
        followerId: "user_fan1",
        followingId: "user_artist1",
      },
      {
        followerId: "user_fan1",
        followingId: "user_artist2",
      },
      {
        followerId: "user_artist1",
        followingId: "user_artist2",
      },
    ],
    skipDuplicates: true,
  });

  // -----------------------------
  // 5. REPORT REASONS
  // -----------------------------
  await prisma.reportReason.createMany({
    data: [
      {
        id: "reason_spam",
        reason: "SPAM",
      },
      {
        id: "reason_copyright",
        reason: "COPYRIGHT",
      },
      {
        id: "reason_inappropriate",
        reason: "INAPPROPRIATE_CONTENT",
      },
    ],
    skipDuplicates: true,
  });

  // -----------------------------
  // 6. REPORTS
  // -----------------------------
  await prisma.report.createMany({
    data: [
      {
        id: "report_1",
        message: "Track uses copyrighted material",
        reporterId: "user_fan1",
        trackId: "track_A1",
        reportReasonId: "reason_copyright",
      },
      {
        id: "report_2",
        message: "Spam or misleading info",
        reporterId: "user_artist2",
        trackId: "track_A2",
        reportReasonId: "reason_spam",
      },
    ],
    skipDuplicates: true,
  });

  const listenerIds = Array.from({ length: 12 }, (_, index) =>
    `user_listener_${String(index + 1).padStart(2, "0")}`
  );
  const trackIds = [
    "track_A1",
    "track_A2",
    "track_A3",
    "track_A4",
    "track_A5",
    "track_A6",
    "track_A7",
    "track_A8",
    "track_A9",
    "track_A10",
    "track_VN01",
    "track_VN02",
    "track_VN03",
    "track_VN04",
    "track_VN05",
  ];
  const daysAgo = (days: number) =>
    new Date(Date.now() - days * 24 * 60 * 60 * 1000);
  const commentTexts = [
    "Đoạn intro cuốn ghê, nghe phát muốn nghe lại.",
    "Bass vào đúng lúc quá, nghe bằng tai nghe rất đã.",
    "Bài này hợp để bật lúc đang làm việc.",
    "Giai điệu chill vừa đủ cho một ngày dài.",
    "Đã lưu vào playlist nghe buổi tối rồi.",
    "Phần chuyển đoạn này hay thật.",
    "Không ngờ mình nghe lặp lại mấy lần luôn.",
    "Vocal và beat nghe cân bằng ghê.",
    "Bài này làm mình nhớ chuyến đi tuần trước.",
    "Mix nghe sạch, mong artist ra thêm nhạc mới.",
    "Đúng kiểu nhạc mình đang tìm hôm nay.",
    "Nghe đoạn cuối thấy muốn nghe lại từ đầu.",
  ];

  const seededLikes = listenerIds.flatMap((userId, userIndex) =>
    Array.from({ length: 8 }, (_, actionIndex) => ({
      id: `seed_like_${userIndex + 1}_${actionIndex + 1}`,
      userId,
      trackId: trackIds[(userIndex * 3 + actionIndex * 2) % trackIds.length],
      createdAt: daysAgo((userIndex * 2 + actionIndex * 3) % 30),
    }))
  );
  await prisma.like.createMany({ data: seededLikes, skipDuplicates: true });

  const seededReposts = listenerIds.flatMap((userId, userIndex) =>
    Array.from({ length: 4 }, (_, actionIndex) => ({
      id: `seed_repost_${userIndex + 1}_${actionIndex + 1}`,
      userId,
      trackId: trackIds[(userIndex * 5 + actionIndex * 4) % trackIds.length],
      createdAt: daysAgo((userIndex * 3 + actionIndex * 6) % 30),
    }))
  );
  await prisma.repost.createMany({ data: seededReposts, skipDuplicates: true });

  const seededComments = listenerIds.flatMap((userId, userIndex) =>
    Array.from({ length: 4 }, (_, actionIndex) => ({
      id: `seed_comment_${userIndex + 1}_${actionIndex + 1}`,
      userId,
      trackId: trackIds[(userIndex * 2 + actionIndex * 3) % trackIds.length],
      content: commentTexts[(userIndex * 4 + actionIndex) % commentTexts.length],
      timestamp: 35 + ((userIndex * 19 + actionIndex * 37) % 140),
      createdAt: daysAgo((userIndex + actionIndex * 5) % 30),
    }))
  );
  await prisma.comment.createMany({
    data: seededComments,
    skipDuplicates: true,
  });

  const seededFollows = listenerIds.flatMap((followerId, userIndex) => {
    const followingIds = [
      "user_artist1",
      "user_artist2",
      listenerIds[(userIndex + 1) % listenerIds.length],
      listenerIds[(userIndex + 4) % listenerIds.length],
    ];

    return followingIds.map((followingId, actionIndex) => ({
      followerId,
      followingId,
      createdAt: daysAgo((userIndex * 4 + actionIndex * 9) % 60),
    }));
  });
  await prisma.follow.createMany({
    data: seededFollows,
    skipDuplicates: true,
  });

  const seededRecentListens = listenerIds.flatMap((userId, userIndex) =>
    Array.from({ length: 10 }, (_, actionIndex) => ({
      userId,
      trackId: trackIds[(userIndex * 4 + actionIndex * 7) % trackIds.length],
      playCount: 1 + ((userIndex * 3 + actionIndex * 5) % 12),
      lastPlayedAt: new Date(
        Date.now() -
          ((userIndex * 11 + actionIndex * 7) % (24 * 30)) * 60 * 60 * 1000
      ),
    }))
  );
  await prisma.recentListen.createMany({
    data: seededRecentListens,
    skipDuplicates: true,
  });

  console.log(
    `✅ Seeded activity for ${listenerIds.length} demo listeners.`
  );
  console.log("✅ Done seeding interactions!");
}
