# Capítulo 2: Isomorfismos de Mellin-Fourier y Representación Operatorial Logarítmica

## 2.1 El Isomorfismo Logarítmico Ponderado
Sobre el espacio de Hilbert $\mathcal{H}_0 = L^2(J, dx)$ con $J = (0, \infty)$, derivado del modelo geométrico unidimensional en el Capítulo 1, introducimos el grupo de Lie uniparamétrico de dilataciones inducido por el difeomorfismo logarítmico $\theta: \mathbb{R} \to (0, \infty)$ definido por $\theta(t) = e^t$. La medida de Haar multiplicativa invariante sobre el grupo abeliano $((0, \infty), \cdot)$ es $d^\times x = \frac{dx}{x}$. La medida de Lebesgue $dx$ sobre $J$ se relaciona con la medida de Haar mediante $dx = x d^\times x$.

Definimos el operador de cambio de variable ponderado $W: L^2(J, dx) \to L^2(\mathbb{R}, dt)$ mediante la regla de asignación:
$$(W \varphi)(t) := e^{t/2} \varphi(e^t), \quad t \in \mathbb{R}.$$

### Teorema 2.1 (Carácter Unitario del Operador Logarítmico)
El operador lineal $W: L^2(J, dx) \to L^2(\mathbb{R}, dt)$ es un isomorfismo unitario entre espacios de Hilbert separables. El operador inverso $W^{-1}: L^2(\mathbb{R}, dt) \to L^2(J, dx)$ está definido por:
$$(W^{-1} h)(x) = x^{-1/2} h(\ln x), \quad x \in J.$$

#### Demostración
Sean $\varphi_1, \varphi_2 \in L^2(J, dx)$. Utilizando el cambio de variable $x = e^t$, para el cual el elemento de diferencial es $dx = e^t dt$, el producto escalar en $L^2(\mathbb{R}, dt)$ se calcula como:
$$\langle W \varphi_1, W \varphi_2 \rangle_{L^2(\mathbb{R})} = \int_{-\infty}^\infty \left(e^{t/2} \varphi_1(e^t)\right) \overline{\left(e^{t/2} \varphi_2(e^t)\right)} \, dt = \int_{-\infty}^\infty \varphi_1(e^t) \overline{\varphi_2(e^t)} e^t \, dt.$$
Sustituyendo $t = \ln x$ y $e^t dt = dx$:
$$\int_{-\infty}^\infty \varphi_1(e^t) \overline{\varphi_2(e^t)} e^t \, dt = \int_0^\infty \varphi_1(x) \overline{\varphi_2(x)} \, dx = \langle \varphi_1, \varphi_2 \rangle_{L^2(J)}.$$
Por consiguiente, $W$ es una isometría. Puesto que $W C_c^\infty(J) = C_c^\infty(\mathbb{R})$ y $C_c^\infty(\mathbb{R})$ es denso en $L^2(\mathbb{R}, dt)$, la imagen $\operatorname{Ran}(W)$ es densa en $L^2(\mathbb{R}, dt)$, lo cual demuestra que $W$ es un operador unitario con $W^* = W^{-1}$. ◼

---

## 2.2 Transformación del Operador Libre de Friedrichs
Estudiamos la representación del operador no acotado de Laplace-Beltrami bajo la acción del isomorfismo unitario $W$. Sea $H_0 = -\frac{d^2}{dx^2}$ con dominio denso $\mathcal{D}(H_0) = C_c^\infty(J) \subset L^2(J, dx)$.

### Teorema 2.2 (Representación Differential Conjunta)
El operador diferencial transformado $\tilde{H}_0 := W H_0 W^{-1}$ actuando en $L^2(\mathbb{R}, dt)$ con dominio $\mathcal{D}(\tilde{H}_0) = C_c^\infty(\mathbb{R})$ viene dado por la expresión:
$$\tilde{H}_0 h(t) = -e^{-2t} \left( \frac{d^2 h}{dt^2}(t) - 2 \frac{dh}{dt}(t) + \frac{3}{4} h(t) \right), \quad h \in C_c^\infty(\mathbb{R}).$$

#### Demostración
Sea $h \in C_c^\infty(\mathbb{R})$ y consideremos la función $f(x) = (W^{-1} h)(x) = x^{-1/2} h(\ln x) \in C_c^\infty(J)$. Aplicando la regla de la cadena para derivar respecto a $x$:
$$\frac{df}{dx}(x) = -\frac{1}{2} x^{-3/2} h(\ln x) + x^{-1/2} h'(\ln x) \frac{1}{x} = x^{-3/2} \left( h'(\ln x) - \frac{1}{2} h(\ln x) \right).$$
Diferenciando una segunda vez respecto a $x$:
$$\frac{d^2 f}{dx^2}(x) = -\frac{3}{2} x^{-5/2} \left( h'(\ln x) - \frac{1}{2} h(\ln x) \right) + x^{-3/2} \frac{d}{dx} \left( h'(\ln x) - \frac{1}{2} h(\ln x) \right)$$
$$= x^{-5/2} \left( -\frac{3}{2} h'(\ln x) + \frac{3}{4} h(\ln x) \right) + x^{-3/2} \left( h''(\ln x) \frac{1}{x} - \frac{1}{2} h'(\ln x) \frac{1}{x} \right)$$
$$= x^{-5/2} \left( h''(\ln x) - 2 h'(\ln x) + \frac{3}{4} h(\ln x) \right).$$

Aplicando la transformación $W$ sobre $(H_0 f)(x) = -\frac{d^2 f}{dx^2}(x)$:
$$(W H_0 W^{-1} h)(t) = e^{t/2} \left( - e^{-5t/2} \left[ h''(t) - 2 h'(t) + \frac{3}{4} h(t) \right] \right) = -e^{-2t} \left( h''(t) - 2 h'(t) + \frac{3}{4} h(t) \right).$$
Esto concluye la demostración del Teorema 2.2. ◼

---

## 2.3 Transformación de Mellin en la Línea Crítica
Para conectar la estructura espectral del operador con el análisis complejo en la recta crítica $\operatorname{Re}(s) = \frac{1}{2}$, introducimos la transformada de Mellin ponderada $\mathcal{M}_{1/2}: L^2(J, dx) \to L^2(\mathbb{R}, d\gamma)$ mediante:
$$(\mathcal{M}_{1/2} \varphi)(\gamma) := \frac{1}{\sqrt{2\pi}} \int_0^\infty \varphi(x) x^{-\frac{1}{2} + i \gamma} \, dx, \quad \gamma \in \mathbb{R}.$$

### Teorema 2.3 (Factorización mediante Fourier e Isometría de Plancherel-Mellin)
La transformada de Mellin en la línea crítica admite la representación $\mathcal{M}_{1/2} = \mathcal{F} \circ W$, donde $\mathcal{F}: L^2(\mathbb{R}, dt) \to L^2(\mathbb{R}, d\gamma)$ es la transformada de Fourier unitaria:
$$(\mathcal{F} h)(\gamma) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^\infty h(t) e^{i \gamma t} \, dt.$$
En consecuencia, $\mathcal{M}_{1/2}$ es un isomorfismo unitario de $L^2(J, dx)$ sobre $L^2(\mathbb{R}, d\gamma)$.

#### Demostración
Sea $\varphi \in C_c^\infty(J)$ y $h = W \varphi \in C_c^\infty(\mathbb{R})$. Evaluando la transformada de Fourier de $h$:
$$(\mathcal{F} (W \varphi))(\gamma) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^\infty e^{t/2} \varphi(e^t) e^{i \gamma t} \, dt.$$
Sustituyendo $x = e^t$, $dt = dx/x$, obtenemos:
$$(\mathcal{F} (W \varphi))(\gamma) = \frac{1}{\sqrt{2\pi}} \int_0^\infty x^{1/2} \varphi(x) x^{i \gamma} \frac{dx}{x} = \frac{1}{\sqrt{2\pi}} \int_0^\infty \varphi(x) x^{-\frac{1}{2} + i \gamma} \, dx = (\mathcal{M}_{1/2} \varphi)(\gamma).$$
Dado que $W: L^2(J, dx) \to L^2(\mathbb{R}, dt)$ y $\mathcal{F}: L^2(\mathbb{R}, dt) \to L^2(\mathbb{R}, d\gamma)$ son isomorfismos unitarios, la composición $\mathcal{M}_{1/2} = \mathcal{F} \circ W$ es una isometría unitaria de espacios de Hilbert. ◼