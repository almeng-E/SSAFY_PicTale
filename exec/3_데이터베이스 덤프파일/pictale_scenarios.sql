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
-- Table structure for table `scenarios`
--

DROP TABLE IF EXISTS `scenarios`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `scenarios` (
  `scenario_id` bigint NOT NULL AUTO_INCREMENT,
  `scenario_name` varchar(50) NOT NULL,
  `subject_id` bigint NOT NULL,
  `user_id` bigint NOT NULL,
  `scenario_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`scenario_id`),
  UNIQUE KEY `scenario_id` (`scenario_id`),
  KEY `subject_id` (`subject_id`),
  KEY `user_id` (`user_id`),
  CONSTRAINT `scenarios_ibfk_1` FOREIGN KEY (`subject_id`) REFERENCES `subjects` (`subject_id`),
  CONSTRAINT `scenarios_ibfk_2` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=175 DEFAULT CHARSET=utf8mb3;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `scenarios`
--

LOCK TABLES `scenarios` WRITE;
/*!40000 ALTER TABLE `scenarios` DISABLE KEYS */;
INSERT INTO `scenarios` VALUES (103,'새 시나리오',1,23,'2025-08-08 10:51:22'),(104,'소녀와 민들레의 비밀 편지',1,22,'2025-08-11 02:25:17'),(105,'바닷속 친구 찾기',1,22,'2025-08-11 13:10:34'),(106,'바닷속 친구 찾기',1,22,'2025-08-11 13:10:50'),(107,'놀이터에서 함께 놀아요',1,22,'2025-08-11 13:43:56'),(108,'놀이터에서 함께 놀아요',1,22,'2025-08-11 13:44:10'),(109,'용감한 늑대의 모험',1,22,'2025-08-12 07:01:50'),(110,'용감한 늑대의 모험',1,22,'2025-08-12 07:02:43'),(115,'새 시나리오',1,23,'2025-08-12 22:17:15'),(119,'소녀와 늑대의 비밀 여행',1,22,'2025-08-13 04:40:25'),(120,'늑대와 소녀의 신기한 발명품',1,22,'2025-08-13 08:44:32'),(121,'강아지 토토의 반짝 하루',1,24,'2025-08-13 16:38:35'),(124,'새 시나리오',1,26,'2025-08-14 23:01:03'),(130,'새 시나리오',3,23,'2025-08-15 16:52:35'),(131,'새 시나리오',3,23,'2025-08-15 17:02:17'),(132,'새 시나리오',3,23,'2025-08-15 17:20:38'),(133,'새 시나리오',3,24,'2025-08-15 17:50:57'),(134,'새 시나리오',3,29,'2025-08-15 18:07:48'),(135,'새 시나리오',3,29,'2025-08-15 18:09:27'),(136,'새 시나리오',3,29,'2025-08-15 18:10:14'),(137,'새 시나리오',3,29,'2025-08-15 18:11:17'),(138,'새 시나리오',3,24,'2025-08-15 18:13:53'),(139,'새 시나리오',3,26,'2025-08-15 18:15:50'),(140,'새 시나리오',3,29,'2025-08-15 18:26:22'),(141,'새 시나리오',4,23,'2025-08-15 19:51:16'),(142,'새 시나리오',3,19,'2025-08-15 22:56:27'),(143,'새 시나리오',4,19,'2025-08-15 23:26:51'),(144,'새 시나리오',4,19,'2025-08-15 23:33:42'),(145,'새 시나리오',2,19,'2025-08-15 23:38:14'),(146,'새 시나리오',3,19,'2025-08-15 23:40:44'),(147,'새 시나리오',5,19,'2025-08-16 11:45:20'),(148,'새 시나리오',5,24,'2025-08-16 16:05:37'),(149,'새 시나리오',3,24,'2025-08-16 16:50:50'),(150,'새 시나리오',3,19,'2025-08-17 00:41:25'),(151,'새 시나리오',3,26,'2025-08-17 12:48:24'),(152,'새 시나리오',3,26,'2025-08-17 12:51:54'),(153,'새 시나리오',3,26,'2025-08-17 13:08:19'),(154,'새 시나리오',3,20,'2025-08-17 13:40:32'),(155,'새 시나리오',3,20,'2025-08-17 13:56:47'),(156,'새 시나리오',1,20,'2025-08-17 14:01:30'),(157,'새 시나리오',3,20,'2025-08-17 14:49:20'),(158,'새 시나리오',3,58,'2025-08-17 14:50:33'),(159,'새 시나리오',3,20,'2025-08-17 14:52:52'),(160,'새 시나리오',3,26,'2025-08-17 14:54:45'),(161,'새 시나리오',3,20,'2025-08-17 15:04:32'),(162,'새 시나리오',2,20,'2025-08-17 15:15:39'),(163,'새 시나리오',3,20,'2025-08-17 15:27:46'),(164,'새 시나리오',3,26,'2025-08-17 15:54:19'),(165,'새 시나리오',3,20,'2025-08-17 15:56:49'),(166,'새 시나리오',3,20,'2025-08-17 16:00:48'),(167,'새 시나리오',3,24,'2025-08-17 16:11:11'),(168,'새 시나리오',3,26,'2025-08-17 16:12:15'),(169,'새 시나리오',3,26,'2025-08-17 16:30:14'),(170,'새 시나리오',3,20,'2025-08-17 17:02:38'),(171,'새 시나리오',1,20,'2025-08-17 17:04:14'),(172,'새 시나리오',3,20,'2025-08-17 17:20:25'),(173,'새 시나리오',2,24,'2025-08-17 17:27:31'),(174,'새 시나리오',3,20,'2025-08-17 17:59:27');
/*!40000 ALTER TABLE `scenarios` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-08-17 20:50:37
