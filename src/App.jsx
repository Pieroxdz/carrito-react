import Automovil from "./components/Automovil"
import Header from "./components/Header"
import useCart from "./hooks/useCart.jsx";

function App() {
    const { data, cart, addToCart, removeFromCart, decreaseQuantity, clearCart, increaseQuantity, } = useCart()

    return (
        <>
            <Header
                cart={cart}
                removeFromCart={removeFromCart}
                decreaseQuantity={decreaseQuantity}
                increaseQuantity={increaseQuantity}
                clearCart={clearCart}
            />

            <main className="container-xl mt-5">
                <h2 className="text-center">Automóviles disponibles</h2>
                <div className="row mt-5">
                    {
                        data.map((automovil) => (
                            <Automovil
                                key={automovil.id}
                                automovil={automovil}
                                addToCart={addToCart}
                            />
                        ))
                    }
                </div>
            </main>

            <footer className="mt-5 py-5">
                <div className="container-xl">
                    <p className="text-center fs-6 mt-4 m-md-0 text-muted">© 2024 Super Carros, Inc</p>
                </div>
            </footer>
        </>
    )
}

export default App
