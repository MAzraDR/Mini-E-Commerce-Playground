import { Container, CssBaseline } from "@mui/material";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeaturedProducts from "./components/FeaturedProducts";
import Categories from "./components/Categories";
import LatestProducts from "./components/LatestProducts";
import Footer from "./components/Footer";

function App() {
	return (
		<>
			<CssBaseline />
			<Container>
				<Navbar />
				<Hero />
				<FeaturedProducts />
				<Categories />
				<LatestProducts />
			</Container>
			<Footer />
		</>
	);
}

export default App;
