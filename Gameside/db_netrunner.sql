-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Apr 16, 2026 at 11:42 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `db_netrunner`
--

-- --------------------------------------------------------

--
-- Table structure for table `game_logs`
--

CREATE TABLE `game_logs` (
  `id` int(11) NOT NULL,
  `username` varchar(50) DEFAULT NULL,
  `action` varchar(50) DEFAULT NULL,
  `score_change` int(11) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `game_logs`
--

INSERT INTO `game_logs` (`id`, `username`, `action`, `score_change`, `created_at`) VALUES
(1, 'Regina', 'BREACH_SUCCESS', 10, '2026-04-16 08:31:08'),
(2, 'Regina', 'BREACH_SUCCESS', 10, '2026-04-16 08:31:25'),
(3, 'Regina', 'BREACH_SUCCESS', 10, '2026-04-16 08:33:10'),
(4, 'Tarexa', 'BREACH_SUCCESS', 10, '2026-04-16 08:34:20'),
(5, 'Tarexa', 'BREACH_SUCCESS', 10, '2026-04-16 08:34:31'),
(6, 'Tarexa', 'BREACH_SUCCESS', 10, '2026-04-16 08:34:40'),
(7, 'Tarexa', 'BREACH_SUCCESS', 10, '2026-04-16 08:34:56'),
(8, 'Tarexa', 'BREACH_SUCCESS', 10, '2026-04-16 08:35:08'),
(9, 'Tarexa', 'BREACH_SUCCESS', 10, '2026-04-16 08:35:15'),
(10, 'Tarexa', 'BREACH_SUCCESS', 10, '2026-04-16 08:35:26'),
(11, 'Tarexa', 'BREACH_SUCCESS', 10, '2026-04-16 09:11:19');

-- --------------------------------------------------------

--
-- Table structure for table `scores`
--

CREATE TABLE `scores` (
  `username` varchar(50) NOT NULL,
  `high_score` int(11) DEFAULT 0,
  `current_level` int(11) DEFAULT 1,
  `best_time` int(11) DEFAULT 0,
  `streak_win` int(11) DEFAULT 0,
  `fail_count` int(11) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `scores`
--

INSERT INTO `scores` (`username`, `high_score`, `current_level`, `best_time`, `streak_win`, `fail_count`) VALUES
('Regina', 30, 2, 7, 0, 0),
('Tarexa', 80, 3, 9, 2, 0);

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `username` varchar(50) NOT NULL,
  `password` varchar(255) DEFAULT NULL,
  `role` enum('member','guest') DEFAULT 'member'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `username`, `password`, `role`) VALUES
(1, 'Tarexa', '$2y$10$HPBYfGS57trhNw5QqoUhQudGv1oi.1MRmoyYQiFzCAHgIj723anjC', 'member'),
(2, 'Regina', '$2y$10$y.dBiypV7tEPrpGB4XZCIOV0Kqj063FZ91TNM./xQpB8p0m33xVLO', 'member');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `game_logs`
--
ALTER TABLE `game_logs`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `scores`
--
ALTER TABLE `scores`
  ADD PRIMARY KEY (`username`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `username` (`username`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `game_logs`
--
ALTER TABLE `game_logs`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `scores`
--
ALTER TABLE `scores`
  ADD CONSTRAINT `scores_ibfk_1` FOREIGN KEY (`username`) REFERENCES `users` (`username`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
