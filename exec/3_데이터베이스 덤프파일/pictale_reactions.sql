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
-- Table structure for table `reactions`
--

DROP TABLE IF EXISTS `reactions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `reactions` (
  `reaction_id` bigint NOT NULL AUTO_INCREMENT,
  `sticker_id` bigint NOT NULL,
  `user_id` bigint NOT NULL,
  `tale_id` bigint NOT NULL,
  PRIMARY KEY (`reaction_id`),
  UNIQUE KEY `reaction_id` (`reaction_id`),
  KEY `sticker_id` (`sticker_id`),
  KEY `user_id` (`user_id`),
  KEY `tale_id` (`tale_id`),
  KEY `idx_user_tale` (`user_id`,`tale_id`),
  CONSTRAINT `reactions_ibfk_1` FOREIGN KEY (`sticker_id`) REFERENCES `stickers` (`sticker_id`),
  CONSTRAINT `reactions_ibfk_2` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`),
  CONSTRAINT `reactions_ibfk_3` FOREIGN KEY (`tale_id`) REFERENCES `tales` (`tale_id`)
) ENGINE=InnoDB AUTO_INCREMENT=72 DEFAULT CHARSET=utf8mb3;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `reactions`
--

LOCK TABLES `reactions` WRITE;
/*!40000 ALTER TABLE `reactions` DISABLE KEYS */;
INSERT INTO `reactions` VALUES (17,3,24,57),(21,2,23,57),(28,3,24,57),(29,5,24,57),(30,6,24,57),(31,9,23,57),(32,12,23,57),(33,9,23,57),(34,12,23,57),(35,16,23,57),(36,19,23,57),(37,18,23,57),(38,17,23,57),(39,19,23,57),(40,19,23,57),(41,1,23,57),(42,1,23,57),(43,1,23,57),(44,13,23,57),(45,17,23,57),(46,18,23,57),(47,13,23,57),(48,18,23,57),(49,17,23,57),(50,14,24,57),(51,8,57,57),(52,13,57,57),(53,18,57,57),(54,13,57,57),(55,18,57,57),(56,16,57,57),(57,1,57,57),(58,14,57,57),(59,19,57,57),(60,18,57,57),(61,9,23,57),(62,15,23,57),(63,16,23,57),(64,19,23,57),(65,10,23,57),(66,14,57,57),(67,13,57,57),(68,13,57,87),(69,13,57,87),(70,1,57,69),(71,8,57,89);
/*!40000 ALTER TABLE `reactions` ENABLE KEYS */;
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
