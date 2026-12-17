--
-- PostgreSQL database dump
--

\restrict dE19siaco07xeDm1ID1bnWdePXVlOZWjDgsGEx3y3D0T52WGaSiREgyguc2WIwG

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
-- Data for Name: categories; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.categories (id, name) VALUES (1, 'Food');
INSERT INTO public.categories (id, name) VALUES (2, 'Household');
INSERT INTO public.categories (id, name) VALUES (3, 'Personal Care');


--
-- Name: categories_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.categories_id_seq', 3, true);


--
-- PostgreSQL database dump complete
--

\unrestrict dE19siaco07xeDm1ID1bnWdePXVlOZWjDgsGEx3y3D0T52WGaSiREgyguc2WIwG


--
-- PostgreSQL database dump
--

\restrict BAxUuOVik3gooYzfAPeiEN75sibedKUMgcZQ0AjHncSV9Yxmg2U0G4UzR0cvve2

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
-- Data for Name: products; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.products (id, american_name, description, category_id) VALUES (1, 'Peanut butter', 'A familiar spread for toast and snacks.', 1);
INSERT INTO public.products (id, american_name, description, category_id) VALUES (2, 'Ranch dressing', 'A creamy dressing often used for salads and dips.', 1);
INSERT INTO public.products (id, american_name, description, category_id) VALUES (3, 'Baking soda', 'A pantry and household staple.', 2);
INSERT INTO public.products (id, american_name, description, category_id) VALUES (4, 'Paper towels', 'Disposable towels for everyday cleaning.', 2);
INSERT INTO public.products (id, american_name, description, category_id) VALUES (5, 'Cotton swabs', 'Small cotton-tipped personal care sticks.', 3);


--
-- Name: products_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.products_id_seq', 5, true);


--
-- PostgreSQL database dump complete
--

\unrestrict BAxUuOVik3gooYzfAPeiEN75sibedKUMgcZQ0AjHncSV9Yxmg2U0G4UzR0cvve2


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


