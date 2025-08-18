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
-- Table structure for table `stickers`
--

DROP TABLE IF EXISTS `stickers`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `stickers` (
  `sticker_id` bigint NOT NULL AUTO_INCREMENT,
  `sticker_img` varchar(255) NOT NULL,
  PRIMARY KEY (`sticker_id`),
  UNIQUE KEY `sticker_id` (`sticker_id`)
) ENGINE=InnoDB AUTO_INCREMENT=20 DEFAULT CHARSET=utf8mb3;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `stickers`
--

LOCK TABLES `stickers` WRITE;
/*!40000 ALTER TABLE `stickers` DISABLE KEYS */;
INSERT INTO `stickers` VALUES (1,'https://i13b210.p.ssafy.io/uploads/sticker/Birthdaycake.png'),(2,'https://i13b210.p.ssafy.io/uploads/sticker/Black-cat.png'),(3,'https://i13b210.p.ssafy.io/uploads/sticker/Bouquetofflowers.png'),(4,'https://i13b210.p.ssafy.io/uploads/sticker/Clapping-hands.png'),(5,'https://i13b210.p.ssafy.io/uploads/sticker/Face-blowing-a-kiss.png'),(6,'https://i13b210.p.ssafy.io/uploads/sticker/Grinning-squinting-face.png'),(7,'https://i13b210.p.ssafy.io/uploads/sticker/Heart-with-ribbon.png'),(8,'https://i13b210.p.ssafy.io/uploads/sticker/Like.png'),(9,'https://i13b210.p.ssafy.io/uploads/sticker/Love-Gift.png'),(10,'https://i13b210.p.ssafy.io/uploads/sticker/Love-hands.png'),(11,'https://i13b210.p.ssafy.io/uploads/sticker/Love.png'),(12,'https://i13b210.p.ssafy.io/uploads/sticker/Medal.png'),(13,'https://i13b210.p.ssafy.io/uploads/sticker/Rabbit.png'),(14,'https://i13b210.p.ssafy.io/uploads/sticker/Smiling-face-with-heart-eyes.png'),(15,'https://i13b210.p.ssafy.io/uploads/sticker/Smiling-face-with-hearts.png'),(16,'https://i13b210.p.ssafy.io/uploads/sticker/Smiling-face.png'),(17,'https://i13b210.p.ssafy.io/uploads/sticker/Star.png'),(18,'https://i13b210.p.ssafy.io/uploads/sticker/Sun-with-face.png'),(19,'https://i13b210.p.ssafy.io/uploads/sticker/Tulip.png');
/*!40000 ALTER TABLE `stickers` ENABLE KEYS */;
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
