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
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `user_id` bigint NOT NULL AUTO_INCREMENT,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) DEFAULT NULL,
  `oauth_provider` varchar(50) DEFAULT NULL,
  `oauth_id` varchar(255) DEFAULT NULL,
  `user_name` varchar(50) NOT NULL,
  `nickname` varchar(50) NOT NULL,
  `profile_image` varchar(255) DEFAULT NULL,
  `birthday` date NOT NULL DEFAULT (curdate()),
  `state` tinyint(1) NOT NULL DEFAULT '1',
  `role` tinyint(1) NOT NULL DEFAULT '0',
  `publish` tinyint(1) NOT NULL DEFAULT '0',
  `regist_date` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  PRIMARY KEY (`user_id`),
  UNIQUE KEY `user_id` (`user_id`),
  UNIQUE KEY `email` (`email`),
  UNIQUE KEY `nickname` (`nickname`)
) ENGINE=InnoDB AUTO_INCREMENT=62 DEFAULT CHARSET=utf8mb3;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (11,'newTest@test.1','$2a$10$7tH1pP0ccAtHMOYaWIUxz.CWpAhtCorliCautbNpNgFIJUhQBXx6u',NULL,NULL,'test1','test1',NULL,'1995-05-15',1,0,0,'2025-08-04 02:17:45.705278'),(12,'newTest@test.2','$2a$10$AIM4e9AB22u3ncmaPD/Gn.24mctucaV5Olurxzg9yYZFeI2ANClzG',NULL,NULL,'test2','test2','http://i13b210.p.ssafy.io/uploads/profile/0e11cb60-8cd6-428d-884c-b4b25cef8cd2.png','1995-05-15',1,0,0,'2025-08-04 02:17:51.439374'),(13,'newTest@test.3','$2a$10$yhXXpEw0kB9B1af14RUbgOHKXAqOIzV21JL5vNUOWpaQzNtxAEGr.',NULL,NULL,'test3','test3',NULL,'1995-05-15',1,0,0,'2025-08-04 06:01:31.787687'),(19,'wonmin@test.com','$2a$10$7tH1pP0ccAtHMOYaWIUxz.CWpAhtCorliCautbNpNgFIJUhQBXx6u',NULL,NULL,'최원민','민원최','http://i13b210.p.ssafy.io/uploads/profile/171f8527-4142-43a4-bacb-b27eae2cf213.jpg','2009-05-06',0,0,0,'2025-08-07 08:07:29.579670'),(20,'yunseo@test.com','$2a$10$7tH1pP0ccAtHMOYaWIUxz.CWpAhtCorliCautbNpNgFIJUhQBXx6u',NULL,NULL,'공윤서','콩',NULL,'2025-08-07',1,0,0,'2025-08-07 08:07:43.636750'),(21,'jaeeun@test.com','$2a$10$7tH1pP0ccAtHMOYaWIUxz.CWpAhtCorliCautbNpNgFIJUhQBXx6u',NULL,NULL,'허재은','허허',NULL,'2025-08-07',1,0,0,'2025-08-07 08:07:44.919738'),(22,'jiheon@test.com','$2a$10$7tH1pP0ccAtHMOYaWIUxz.CWpAhtCorliCautbNpNgFIJUhQBXx6u',NULL,NULL,'이지헌','지허니',NULL,'2025-08-07',1,0,0,'2025-08-07 08:07:46.555460'),(23,'hyeyoon@test.com','$2a$10$7tH1pP0ccAtHMOYaWIUxz.CWpAhtCorliCautbNpNgFIJUhQBXx6u',NULL,NULL,'오혜윤','혜윤','https://i13b210.p.ssafy.io/uploads/profile/0a499830-5423-4965-9880-adfe9179cb43.png','2020-08-07',1,0,0,'2025-08-07 08:07:48.214207'),(24,'chaeha@test.com','$2a$10$7tH1pP0ccAtHMOYaWIUxz.CWpAhtCorliCautbNpNgFIJUhQBXx6u',NULL,NULL,'김채하','채짱','http://i13b210.p.ssafy.io/uploads/profile/87ff3c2c-64fb-4517-9dd4-abd26ce0ded5.png','2025-08-07',1,0,0,'2025-08-07 08:07:49.338186'),(26,'test@test.com','$2a$10$7tH1pP0ccAtHMOYaWIUxz.CWpAhtCorliCautbNpNgFIJUhQBXx6u',NULL,NULL,'test','test','https://i13b210.p.ssafy.io/uploads/profile/58ddd539-3c8e-478d-9c30-59cec7db8b44.png','1995-05-15',1,0,0,'2025-08-04 02:17:45.705278'),(29,'admin@test.com','$2a$10$7tH1pP0ccAtHMOYaWIUxz.CWpAhtCorliCautbNpNgFIJUhQBXx6u',NULL,NULL,'관리자','관리자',NULL,'2025-08-14',1,1,0,'2025-08-14 02:27:18.616125'),(30,'sally011016@gmail.com',NULL,'google','106582493315947601801','허재은','아니',NULL,'2009-02-17',0,0,0,'2025-08-14 11:57:30.529670'),(31,'jaye20921@gmail.com',NULL,'google','111131753518619798938','허재은','망고',NULL,'2007-04-17',0,0,0,'2025-08-14 11:59:43.352333'),(32,'jaye20420@gmail.com',NULL,'google','101623278484779951365','김정민','달이',NULL,'2007-05-18',0,0,0,'2025-08-14 13:46:35.215643'),(33,'kimcheaha0617@gmail.com','$2a$10$Yyd.aXR7Eoh3oI4iMRmBZ.6eviAkq37qgubRTH70T69KInNlJ19q2',NULL,NULL,'김채하','채하',NULL,'2025-08-15',1,0,0,'2025-08-15 11:09:59.180866'),(57,'ljh4839073@nate.com',NULL,'kakao','4375329200','asdf','zsdxv',NULL,'2013-11-13',1,0,0,'2025-08-17 01:58:58.827354'),(58,'99dbstj99@naver.com','$2a$10$7ECpZPazA1qVr8qE5puHFO1ZZnQVgyThj7x2su7EThTAf2e1DbyzK',NULL,NULL,'공윤서','윤서','https://i13b210.p.ssafy.io/uploads/profile/fbd66982-4621-40a6-bfb4-33cfa4cec4dd.jpg','1999-11-17',1,0,0,'2025-08-17 05:44:56.496555'),(60,'dlgusfo02@gmail.com',NULL,'google','118004386353424288913','ㅁㄴㅇ','ㅋㅊㅌㅍ',NULL,'2014-11-13',1,0,0,'2025-08-17 06:24:43.841799'),(61,'ljh4839073@naver.com','$2a$10$KwwgE0wofKQXYy4AMftZ1OHOQssqOGRvjMH3D6ghMBa.hbNZkuYpu',NULL,NULL,'xzscv','zxbzxc',NULL,'2014-12-13',1,0,0,'2025-08-17 06:25:21.803441');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-08-17 20:50:36
