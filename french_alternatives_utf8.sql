--
-- PostgreSQL database dump
--

\restrict xd8VlcK9n0BeiKUANcGVeaVeghndYw2WpWOaZMRjpSuTbL9XsOBimV2wFcf0keU

-- Dumped from database version 16.16
-- Dumped by pg_dump version 16.16

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Data for Name: french_alternatives; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.french_alternatives (id, product_id, french_name, notes) VALUES (1, 1, 'Beurre de cacahuètes', 'Look for a version made with 100% peanuts.');
INSERT INTO public.french_alternatives (id, product_id, french_name, notes) VALUES (2, 2, 'Sauce salade au yaourt', 'A creamy yogurt-based dressing is a useful local alternative.');
INSERT INTO public.french_alternatives (id, product_id, french_name, notes) VALUES (3, 3, 'Bicarbonate de soude', 'Available in many supermarkets and pharmacies.');
INSERT INTO public.french_alternatives (id, product_id, french_name, notes) VALUES (4, 4, 'Essuie-tout', 'The common French term for paper towels.');
INSERT INTO public.french_alternatives (id, product_id, french_name, notes) VALUES (5, 5, 'Coton-tiges', 'You can find paper-stem versions in French pharmacies.');


--
-- Name: french_alternatives_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.french_alternatives_id_seq', 5, true);


--
-- PostgreSQL database dump complete
--

\unrestrict xd8VlcK9n0BeiKUANcGVeaVeghndYw2WpWOaZMRjpSuTbL9XsOBimV2wFcf0keU

