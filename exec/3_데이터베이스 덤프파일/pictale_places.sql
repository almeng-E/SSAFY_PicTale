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
-- Table structure for table `places`
--

DROP TABLE IF EXISTS `places`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `places` (
  `place_id` bigint NOT NULL AUTO_INCREMENT,
  `subject_id` bigint NOT NULL,
  `place_name` varchar(255) NOT NULL,
  `place_name_kr` varchar(255) NOT NULL,
  PRIMARY KEY (`place_id`),
  UNIQUE KEY `place_id` (`place_id`),
  KEY `subject_id` (`subject_id`),
  CONSTRAINT `places_ibfk_1` FOREIGN KEY (`subject_id`) REFERENCES `subjects` (`subject_id`)
) ENGINE=InnoDB AUTO_INCREMENT=31 DEFAULT CHARSET=utf8mb3;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `places`
--

LOCK TABLES `places` WRITE;
/*!40000 ALTER TABLE `places` DISABLE KEYS */;
INSERT INTO `places` VALUES (1,1,'house','집'),(2,1,'kindergarden','유치원'),(3,1,'library','도서관'),(4,1,'playground','놀이터'),(5,1,'country','시골'),(6,1,'city','도시'),(7,1,'restaurant','식당'),(8,1,'road','길'),(9,2,'forest','산/숲'),(10,2,'sea','바다'),(11,2,'river-lake','강/호수'),(12,3,'under-sea','바닷속'),(13,3,'universe','우주'),(14,3,'sky','하늘 (구름 위)'),(15,3,'palace','성 (궁전)'),(16,3,'candy-house','과자 집'),(17,3,'witch-house','마녀 집'),(18,3,'fairy-forest','요정 숲'),(19,3,'dinosaur','공룡세계'),(20,3,'stage','무도회'),(21,3,'chosun','조선시대'),(22,4,'robot-village','로봇 마을'),(23,4,'future-city','미래 도시'),(24,4,'universe','우주'),(25,4,'alien-planet','외계 행성'),(26,5,'polar-region','남극/북극'),(27,5,'desert','사막'),(28,5,'jungle','정글'),(29,5,'pirate-ship','해적선'),(30,5,'treasure-island','보물섬');
/*!40000 ALTER TABLE `places` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-08-17 20:50:39
