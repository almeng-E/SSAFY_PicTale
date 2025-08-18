-- MySQL dump 10.13  Distrib 8.0.42, for Win64 (x86_64)
--
-- Host: 13.124.10.155    Database: pictale
-- ------------------------------------------------------
-- Server version	8.0.42

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `tales`
--

DROP TABLE IF EXISTS `tales`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tales` (
  `tale_id` bigint NOT NULL AUTO_INCREMENT,
  `scenario_id` bigint NOT NULL,
  `tale_title` varchar(50) NOT NULL DEFAULT 'processing',
  `tale_cover` varchar(255) DEFAULT NULL,
  `publish` tinyint NOT NULL DEFAULT '1',
  `tale_summary` text,
  `tale_date` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `subject_id` bigint NOT NULL,
  `user_id` bigint NOT NULL,
  `reaction_img` varchar(255) NOT NULL,
  `tale_state` tinyint NOT NULL DEFAULT '0',
  `reaction_count` bigint NOT NULL DEFAULT '0',
  `custom_cover` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`tale_id`),
  UNIQUE KEY `tale_id` (`tale_id`),
  KEY `scenario_id` (`scenario_id`),
  KEY `subject_id` (`subject_id`),
  KEY `user_id` (`user_id`),
  CONSTRAINT `tales_ibfk_1` FOREIGN KEY (`scenario_id`) REFERENCES `scenarios` (`scenario_id`),
  CONSTRAINT `tales_ibfk_2` FOREIGN KEY (`subject_id`) REFERENCES `subjects` (`subject_id`),
  CONSTRAINT `tales_ibfk_3` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=97 DEFAULT CHARSET=utf8mb3;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tales`
--

LOCK TABLES `tales` WRITE;
/*!40000 ALTER TABLE `tales` DISABLE KEYS */;
INSERT INTO `tales` VALUES (53,119,'소녀와 늑대의 비밀 여행','http://i13b210.p.ssafy.io/uploads/tale/tales/tale_53_4750d267/cover.png',1,'소녀와 늑대가 함께하는 신비로운 여행 속에서 친절과 우정의 힘을 발견해 보세요! 이 책은 어린이들에게 소중한 가치들을 자연스럽게 전해줍니다.','2025-08-13 04:44:02',5,24,'https://i13b210.p.ssafy.io/uploads/reaction/reaction_table.png',1,0,NULL),(55,120,'늑대와 소녀의 신기한 발명품','http://13.124.10.155/data/illustrations/tales/tale_55_9a904605/cover.png',1,'이 책은 용감한 늑대와 소녀가 함께 신기한 발명품을 만들어가는 과정을 담고 있습니다. 우정과 호기심이 가득한 이 이야기를 통해 독자들은 함께 나누는 기쁨을 느낄 수 있을 것입니다.','2025-08-13 08:49:07',5,22,'https://i13b210.p.ssafy.io/uploads/reaction/reaction_table.png',1,0,NULL),(57,121,'강아지 토토의 반짝 하루','http://i13b210.p.ssafy.io/uploads/tale/tales/tale_57_05fce042/cover.png',1,'토토가 하루 동안 겪는 신나는 모험을 통해 친구들과의 나눔과 친절의 의미를 배우는 이야기입니다. 귀여운 강아지 토토와 함께 즐거운 시간을 보내보세요!','2025-08-13 16:40:03',1,24,'https://i13b210.p.ssafy.io/uploads//reaction/reaction57.png',1,41,NULL),(63,142,'옷을 나누는 날','http://i13b210.p.ssafy.io/uploads/tale/tales/tale_63_1beb747d/cover.png',1,'작고 귀여운 동물이 친구들과 함께 특별한 옷을 나누는 이야기를 통해 나눔의 기쁨을 느끼게 해주는 책입니다. 함께 나누는 순간이 얼마나 소중한지 알게 될 거예요!','2025-08-15 22:56:27',3,19,'https://i13b210.p.ssafy.io/uploads/reaction/reaction_table.png',1,0,'https://i13b210.p.ssafy.io/uploads/tale/cover/3c2a550c-0cd9-402a-a85b-5f3ffc80a7d3.png'),(64,143,'임금님의 따뜻한 마음','http://i13b210.p.ssafy.io/uploads/tale/tales/tale_64_c4a1e209/cover.png',1,'임금님이 자신의 왕국에서 친절과 나눔의 중요성을 배우는 이야기입니다. 이 책을 통해 작은 행동이 큰 변화를 가져올 수 있음을 느껴보세요.','2025-08-15 23:26:51',4,19,'https://i13b210.p.ssafy.io/uploads/reaction/reaction_table.png',1,0,'https://i13b210.p.ssafy.io/uploads/tale/cover/a1283933-65a3-4617-b242-b80767eaa30b.png'),(65,144,'친절한 나무의 이야기','http://i13b210.p.ssafy.io/uploads/tale/tales/tale_65_281ae1c7/cover.png',1,'이 책은 따뜻한 나무가 친구들을 도우며 나누는 행복한 순간들을 담고 있습니다. 작은 행동이 큰 변화를 만들어낼 수 있다는 것을 느끼게 해줄 거예요.','2025-08-15 23:33:42',4,19,'https://i13b210.p.ssafy.io/uploads/reaction/reaction_table.png',1,0,'https://i13b210.p.ssafy.io/uploads/tale/cover/cd4b0908-309c-41d0-82ba-56b57bd76121.png'),(66,145,'가방의 여행','http://i13b210.p.ssafy.io/uploads/tale/tales/tale_66_67791675/cover.png',1,'우울한 가방이 행복을 찾기 위해 떠나는 여행을 통해 나누는 기쁨과 소중함을 느껴보세요. 친구와의 소중한 만남이 가방의 마음을 변화시킵니다.','2025-08-15 23:38:14',2,19,'https://i13b210.p.ssafy.io/uploads/reaction/reaction_table.png',1,0,'https://i13b210.p.ssafy.io/uploads/tale/cover/8b9ca220-ea2f-43a4-a05a-90a396f49f16.png'),(67,146,'하늘의 임금님','http://i13b210.p.ssafy.io/uploads/tale/tales/tale_67_a17fb2ff/cover.png',1,'하늘에서 펼쳐지는 임금님의 특별한 모험을 따라가 보세요. 친구와의 나눔을 통해 진정한 행복을 발견하는 이야기입니다.','2025-08-15 23:40:44',3,19,'https://i13b210.p.ssafy.io/uploads/reaction/reaction_table.png',1,0,'https://i13b210.p.ssafy.io/uploads/tale/cover/91568dd6-e1fe-431e-b86c-03d00f89aee0.png'),(68,147,'임금님 나무의 모험','http://i13b210.p.ssafy.io/uploads/tale/tales/tale_68_88062794/cover.png',1,'임금님 나무가 해적선에서 친구들과 함께 나누고 배려하는 따뜻한 이야기를 들려줍니다. 이 책은 소중한 우정과 나눔의 가치를 아름답게 보여줍니다.','2025-08-16 11:45:20',5,19,'https://i13b210.p.ssafy.io/uploads/reaction/reaction_table.png',1,0,'https://i13b210.p.ssafy.io/uploads/tale/cover/3fd1cd4e-f88b-436e-ab1c-71abb6bc4217.png'),(69,148,'해적의 모험','http://i13b210.p.ssafy.io/uploads/tale/tales/tale_69_7be2d536/cover.png',1,'친구와 함께 행복한 모험을 떠나는 해적의 이야기! 함께 나누고 배려하는 마음을 통해 진정한 보물을 발견해보세요.','2025-08-16 16:05:38',5,24,'https://i13b210.p.ssafy.io/uploads//reaction/reaction69.png',1,1,'https://i13b210.p.ssafy.io/uploads/tale/cover/31d79cb8-1e3b-4d5b-be92-16e541e1fb98.png'),(70,149,'친구의 변신','http://i13b210.p.ssafy.io/uploads/tale/tales/tale_70_e18eb2ca/cover.png',1,'강아지와 거북이, 그리고 오리의 신나는 모험을 통해 친구를 돕는 따뜻한 마음을 배워보세요. 변신의 마법으로 서로를 이해하고 사랑하는 이야기가 펼쳐집니다.','2025-08-16 16:50:50',3,24,'https://i13b210.p.ssafy.io/uploads/reaction/reaction_table.png',1,0,'https://i13b210.p.ssafy.io/uploads/tale/cover/55c8d936-9734-4d76-9c25-3527ce8abefc.png'),(71,150,'임금님의 슬픈 책','http://i13b210.p.ssafy.io/uploads/tale/tales/tale_71_570c7d76/cover.png',1,'이 이야기는 슬픔을 이겨내고 진정한 행복을 찾는 임금님의 여정을 담고 있습니다. 작은 행동들이 어떻게 큰 변화를 가져오는지 함께 알아보세요!','2025-08-17 00:41:25',3,19,'https://i13b210.p.ssafy.io/uploads/reaction/reaction_table.png',1,0,NULL),(82,161,'공주님과 토끼의 특별한 하루','http://i13b210.p.ssafy.io/uploads/tale/tales/tale_82_f6449257/cover.png',1,'공주님과 귀여운 토끼가 함께 모험을 떠나며 나눔의 기쁨과 우정을 배우는 이야기를 만나보세요! 사랑과 친절로 가득한 이 책은 아이들에게 따뜻한 감동을 선사합니다.','2025-08-17 15:04:32',3,20,'https://i13b210.p.ssafy.io/uploads/reaction/reaction_table.png',1,0,'https://i13b210.p.ssafy.io/uploads/tale/cover/16fc1951-5cba-4330-ac33-68622c777227.png'),(87,166,'무지개를 찾는 토끼 공주님','http://i13b210.p.ssafy.io/uploads/tale/tales/tale_87_ec20ff93/cover.png',1,'토끼 공주님과 친구들이 무지개를 찾아 떠나는 모험을 통해 나누고 배려하는 마음을 배우는 이야기를 만나보세요!','2025-08-17 16:00:48',3,20,'https://i13b210.p.ssafy.io/uploads//reaction/reaction87.png',1,2,NULL),(88,167,'강아지와 오리의 우정','http://i13b210.p.ssafy.io/uploads/tale/tales/tale_88_132957ea/cover.png',1,'강아지와 오리가 서로 다른 세상에서 친구가 되는 과정을 통해 나누고 배려하는 마음을 배워보세요. 함께하는 즐거움이 가득한 이 이야기를 통해 우정의 소중함을 느낄 수 있어요.','2025-08-17 16:11:11',3,24,'https://i13b210.p.ssafy.io/uploads/reaction/reaction_table.png',1,0,'https://i13b210.p.ssafy.io/uploads/tale/cover/7bd7c936-583f-4f50-8397-88e2dd5bc332.png'),(89,168,'행복한 꽃의 모험','http://i13b210.p.ssafy.io/uploads/tale/tales/tale_89_e59298d8/cover.png',1,'이 책은 꽃이 세상에서 친구를 만들고, 함께 즐거움을 나누는 이야기를 담고 있습니다. 친절함과 나눔의 중요성을 배우며, 독자들은 따뜻한 마음을 느낄 것입니다.','2025-08-17 16:12:15',3,26,'https://i13b210.p.ssafy.io/uploads//reaction/reaction89.png',1,1,'https://i13b210.p.ssafy.io/uploads/tale/cover/328fcfbc-36fb-47c6-bfa1-f3ba47a9d884.png'),(90,169,'꽃의 밤 이야기','http://i13b210.p.ssafy.io/uploads/tale/tales/tale_90_9d0bdb3a/cover.png',1,'어두운 밤, 슬픈 나무가 꽃을 통해 친구들과의 소중한 마음을 느끼게 되는 이야기를 담고 있습니다. 함께 나누는 따뜻한 순간들이 여러분을 기다립니다!','2025-08-17 16:30:14',3,26,'https://i13b210.p.ssafy.io/uploads/reaction/reaction_table.png',1,0,NULL),(95,173,'강아지와 오리의 특별한 하루','http://i13b210.p.ssafy.io/uploads/tale/tales/tale_95_bc7beb75/cover.png',1,'강아지와 오리가 함께 놀며 우정을 쌓는 이야기를 통해 나눔의 소중함을 배워보세요. 서로를 이해하고 도와주며 진정한 친구가 되어가는 과정을 담았습니다.','2025-08-17 17:27:31',2,24,'https://i13b210.p.ssafy.io/uploads/reaction/reaction_table.png',1,0,'https://i13b210.p.ssafy.io/uploads/tale/cover/aaa4c815-de1e-4873-a92d-5e5c3fb662b0.png'),(96,174,'공주님과 토끼의 즐거운 하루','http://i13b210.p.ssafy.io/uploads/tale/tales/tale_96_584c8a16/cover.png',1,'공주님과 토끼가 함께하는 신나는 모험 속에서 친절과 나눔의 아름다움을 발견해 보세요! 이 책은 사랑스러운 캐릭터들과 함께 따뜻한 메시지를 전합니다.','2025-08-17 17:59:27',3,20,'https://i13b210.p.ssafy.io/uploads/reaction/reaction_table.png',1,0,'https://i13b210.p.ssafy.io/uploads/tale/cover/89d649c5-bcdf-4902-92d3-5942c80471f2.png');
/*!40000 ALTER TABLE `tales` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-08-17 20:50:33
