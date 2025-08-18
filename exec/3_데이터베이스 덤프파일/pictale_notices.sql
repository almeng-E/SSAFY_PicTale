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
-- Table structure for table `notices`
--

DROP TABLE IF EXISTS `notices`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `notices` (
  `notice_id` bigint NOT NULL AUTO_INCREMENT,
  `notice_text` text NOT NULL,
  `user_id` bigint NOT NULL,
  `notice_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`notice_id`),
  UNIQUE KEY `notice_id` (`notice_id`),
  KEY `user_id` (`user_id`),
  CONSTRAINT `notices_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=155 DEFAULT CHARSET=utf8mb3;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `notices`
--

LOCK TABLES `notices` WRITE;
/*!40000 ALTER TABLE `notices` DISABLE KEYS */;
INSERT INTO `notices` VALUES (81,'2025-08-17 00:41:27\nAI 서버 호출이 실패했습니다.',19,'2025-08-17 00:41:27'),(90,'2025-08-17 12:48:23\nAI 서버 호출이 실패했습니다.',26,'2025-08-17 12:48:24'),(91,'2025-08-17 12:51:54\nAI 서버 호출이 실패했습니다.',26,'2025-08-17 12:51:54'),(92,'2025-08-17 13:08:18\nAI 서버 호출이 실패했습니다.',26,'2025-08-17 13:08:19'),(97,'2025-08-17 14:50:32\nAI 서버 호출이 실패했습니다.',58,'2025-08-17 14:50:33'),(100,'2025-08-17 14:54:45\nAI 서버 호출이 실패했습니다.',26,'2025-08-17 14:54:45'),(105,'2025-08-17 15:54:19\nAI 서버 호출이 실패했습니다.',26,'2025-08-17 15:54:20'),(109,'2025-08-17 16:12:16\nAI 서버 호출이 실패했습니다.',26,'2025-08-17 16:12:17'),(112,'2025-08-17 16:30:16\nAI 서버 호출이 실패했습니다.',26,'2025-08-17 16:30:16'),(131,'test2님이 작가님을 팔로우합니다.',57,'2025-08-17 19:35:15'),(132,'test2님이 작가님을 팔로우합니다.',57,'2025-08-17 19:41:37'),(143,'zsdxv님이 작가님을 팔로우합니다.',24,'2025-08-17 19:43:37'),(144,'zsdxv님이 작가님을 팔로우합니다.',24,'2025-08-17 19:43:37'),(145,'zsdxv님이 작가님을 팔로우합니다.',24,'2025-08-17 19:43:38'),(146,'zsdxv님이 작가님을 팔로우합니다.',24,'2025-08-17 19:43:38'),(147,'zsdxv님이 작가님을 팔로우합니다.',24,'2025-08-17 19:43:38'),(148,'zsdxv님이 작가님을 팔로우합니다.',24,'2025-08-17 19:43:38'),(149,'zsdxv님이 작가님을 팔로우합니다.',24,'2025-08-17 19:43:39'),(150,'zsdxv님이 작가님을 팔로우합니다.',24,'2025-08-17 19:43:39'),(151,'zsdxv님이 작가님을 팔로우합니다.',24,'2025-08-17 19:43:39'),(152,'zsdxv님이 작가님을 팔로우합니다.',24,'2025-08-17 19:43:39'),(153,'zsdxv님이 작가님을 팔로우합니다.',24,'2025-08-17 19:43:40'),(154,'zsdxv님이 작가님을 팔로우합니다.',24,'2025-08-17 19:43:40');
/*!40000 ALTER TABLE `notices` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-08-17 20:50:35
