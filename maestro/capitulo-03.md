# Capítulo 3: Transformación Integral de Mellin-Fourier y Representación Operatorial de la Función Xi de Riemann

## 3.1 Isometría de Mellin-Fourier en la Línea Crítica

Sea $\mathcal{H} = L^2(\mathbb{R}_+, dx)$ el espacio de Hilbert de funciones medibles de cuadrado integrable respecto a la medida de Lebesgue sobre la semirrecta positiva $\mathbb{R}_+ = (0, \infty)$. Para cada $t \in \mathbb{R}$, definimos la transformada de Mellin evaluada sobre la línea crítica $\operatorname{Re}(s) = \frac{1}{2}$, denotada por el operador integral $\mathcal{M}_{1/2}: \mathcal{H} \to L^2(\mathbb{R}, dt)$, mediante el límite en norma $L^2$:

$$\left( \mathcal{M}_{1/2} f \right)(t) = \frac{1}{\sqrt{2\pi}} \int_0^\infty x^{-\frac{1}{2} + i t} f(x) \, dx.$$

---

### Teorema 3.1 (Unitariedad de la Transformada de Mellin y Diagonalización Espectral)
El operador $\mathcal{M}_{1/2}: L^2(\mathbb{R}_+, dx) \to L^2(\mathbb{R}, dt)$ es un isomorfismo unitario entre espacios de Hilbert. Además, el operador del generador de dilataciones $H = \overline{H_0}$, definido sobre su dominio autoadjunto $\mathcal{D}(H) \subset \mathcal{H}$, es unitariamente equivalente al operador de multiplicación por la variable real $t$ sobre $L^2(\mathbb{R}, dt)$:

$$\mathcal{M}_{1/2} H \mathcal{M}_{1/2}^* = M_t,$$

donde $(M_t g)(t) = t \cdot g(t)$ para todo $g \in \mathcal{D}(M_t) = \left\{ g \in L^2(\mathbb{R}, dt) \;\middle|\; t \cdot g(t) \in L^2(\mathbb{R}, dt) \right\}$.

#### Demostración
**Parte I: Demostración de la Isometría y Suprayectividad.**
Consideremos la transformación isométrica unitaria $U: L^2(\mathbb{R}_+, dx) \to L^2(\mathbb{R}, dy)$ introducida mediante el cambio de variable logarítmico $y = \ln x$, donde $(U f)(y) = e^{y/2} f(e^y)$.
Sea $\mathcal{F}: L^2(\mathbb{R}, dy) \to L^2(\mathbb{R}, dt)$ la transformada clásica de Fourier en $\mathbb{R}$, dada por:
$$(\mathcal{F} h)(t) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^\infty e^{-i t y} h(y) \, dy.$$
Dado que $\mathcal{F}$ es un operador unitario en virtud del Teorema de Plancherel, la composición $\mathcal{F} \circ U$ actúa sobre $f \in L^2(\mathbb{R}_+, dx)$ como:
$$\left( (\mathcal{F} \circ U) f \right)(t) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^\infty e^{-i t y} e^{y/2} f(e^y) \, dy.$$
Realizando la sustitución $x = e^y$, con $dx = e^y dy$, se obtiene:
$$\left( (\mathcal{F} \circ U) f \right)(t) = \frac{1}{\sqrt{2\pi}} \int_0^\infty e^{-i t \ln x} x^{1/2} f(x) \frac{dx}{x} = \frac{1}{\sqrt{2\pi}} \int_0^\infty x^{-\frac{1}{2} - i t} f(x) \, dx.$$
Definiendo $\mathcal{M}_{1/2} = \mathcal{C} \circ \mathcal{F} \circ U$, donde $(\mathcal{C} g)(t) = g(-t)$ es el operador unitario de paridad, deducimos que $\mathcal{M}_{1/2}$ es la composición de tres operadores unitarios: $\mathcal{C}$, $\mathcal{F}$ y $U$. Por consiguiente, $\mathcal{M}_{1/2}$ es un operador unitario que preserva la estructura de producto escalar:
$$\langle \mathcal{M}_{1/2} f_1, \mathcal{M}_{1/2} f_2 \rangle_{L^2(\mathbb{R})} = \langle f_1, f_2 \rangle_{\mathcal{H}} \quad \forall f_1, f_2 \in \mathcal{H}.$$

**Parte II: Diagonalización Operatorial de $H$.**
Sea $f \in C_c^\infty(\mathbb{R}_+)$. Evaluamos la acción del operador $\mathcal{M}_{1/2}$ sobre $H_0 f = -i \left( x f' + \frac{1}{2} f \right)$:
$$\left( \mathcal{M}_{1/2} H_0 f \right)(t) = \frac{-i}{\sqrt{2\pi}} \int_0^\infty x^{-\frac{1}{2} + i t} \left( x f'(x) + \frac{1}{2} f(x) \right) dx.$$
Integrando por partes el término $x f'(x)$:
$$\int_0^\infty x^{\frac{1}{2} + i t} f'(x) \, dx = \left[ x^{\frac{1}{2} + i t} f(x) \right]_0^\infty - \left( \frac{1}{2} + i t \right) \int_0^\infty x^{-\frac{1}{2} + i t} f(x) \, dx.$$
Puesto que $f$ posee soporte compacto contenido en $(0, \infty)$, los términos límite se anulan idénticamente. Por lo tanto:
$$\left( \mathcal{M}_{1/2} H_0 f \right)(t) = \frac{-i}{\sqrt{2\pi}} \left[ -\left( \frac{1}{2} + i t \right) \int_0^\infty x^{-\frac{1}{2} + i t} f(x) \, dx + \frac{1}{2} \int_0^\infty x^{-\frac{1}{2} + i t} f(x) \, dx \right]$$
$$= \frac{-i}{\sqrt{2\pi}} \left( -i t \right) \int_0^\infty x^{-\frac{1}{2} + i t} f(x) \, dx = t \cdot \left( \mathcal{M}_{1/2} f \right)(t) = (M_t \mathcal{M}_{1/2} f)(t).$$
Por densidad de $C_c^\infty(\mathbb{R}_+)$ en $\mathcal{D}(H)$, la relación de equivalencia unitaria $\mathcal{M}_{1/2} H \mathcal{M}_{1/2}^* = M_t$ se extiende al operador autoadjunto clausurado $H$, completando la demostración. $\blacksquare$

---

## 3.2 La Función $\Xi$ de Riemann y la Representación de Núcleo Integrable

Definimos la función entera $\xi(s)$ de Riemann mediante
$$\xi(s) = \frac{1}{2} s (s - 1) \pi^{-s/2} \Gamma\left(\frac{s}{2}\right) \zeta(s), \quad s \in \mathbb{C}.$$
Sobre la línea crítica $s = \frac{1}{2} + i t$, introducimos la función $\Xi(t) := \xi\left(\frac{1}{2} + i t\right)$. La función $\Xi(t)$ es una función entera par de orden de crecimiento 1 en el plano complejo.

### Teorema 3.2 (Representación Espectral del Núcleo de la Función $\Xi$)
Existe un núcleo invariante $K \in L^1(\mathbb{R}_+, dx) \cap L^2(\mathbb{R}_+, dx)$ tal que la función $\Xi(t)$ admite la representación exacta como la transformada de Mellin sobre la línea crítica del núcleo $K$:

$$\frac{1}{\sqrt{2\pi}} \Xi(t) = \left( \mathcal{M}_{1/2} K \right)(t) = \frac{1}{\sqrt{2\pi}} \int_0^\infty x^{-\frac{1}{2} + i t} K(x) \, dx,$$

donde la función núcleo $K: (0, \infty) \to \mathbb{R}$ está dada por la serie absolutamente convergente
$$K(x) = 2 x^{1/2} \sum_{n=1}^\infty \left( 2\pi^2 n^4 x^4 - 3\pi n^2 x^2 \right) e^{-n^2 \pi x^2}.$$

#### Demostración
Consideremos la función teta de Jacobi $\psi(x) = \sum_{n=1}^\infty e^{-n^2 \pi x}$ para $x > 0$. Mediante la fórmula de suma de Poisson, $\psi(x)$ satisface la identidad funcional:
$$1 + 2\psi(x) = x^{-1/2} \left( 1 + 2\psi(x^{-1}) \right).$$
La representación integral clásica de Riemann para la función $\xi(s)$ se expresa como:
$$\xi(s) = \int_0^\infty x^{\frac{s}{2} - 1} \cdot \left( 2\pi^2 x^2 \psi''(x) + 3\pi x \psi'(x) \right) dx.$$
Efectuando el cambio de variable $x = u^2$, de modo que $dx = 2u \, du$, y sustituyendo la expresión explícita de las derivadas de la función teta:
$$\xi(s) = \int_0^\infty u^{s - 1} \left[ 2 \sum_{n=1}^\infty \left( 2\pi^2 n^4 u^4 - 3\pi n^2 u^2 \right) e^{-n^2 \pi u^2} \right] du.$$
Evaluando en la línea crítica $s = \frac{1}{2} + i t$:
$$\Xi(t) = \xi\left(\frac{1}{2} + i t\right) = \int_0^\infty u^{-\frac{1}{2} + i t} \left[ 2 u^{1/2} \sum_{n=1}^\infty \left( 2\pi^2 n^4 u^4 - 3\pi n^2 u^2 \right) e^{-n^2 \pi u^2} \right] du.$$
Definiendo $K(u) = 2 u^{1/2} \sum_{n=1}^\infty \left( 2\pi^2 n^4 u^4 - 3\pi n^2 u^2 \right) e^{-n^2 \pi u^2}$, observamos que $K(u)$ es una función suave en $(0, \infty)$ con decaimiento super-exponencial cuando $u \to \infty$. Además, debido a la relación funcional de Jacobi bajo la transformación $u \mapsto u^{-1}$, la función $K(u)$ satisface la simetría $K(u^{-1}) = u^2 K(u)$, lo cual garantiza la integrabilidad al cuadrado $K \in L^2(\mathbb{R}_+, du)$.

Multiplicando por la constante de normalización $\frac{1}{\sqrt{2\pi}}$, obtenemos la identidad operatorial espectral:
$$\frac{1}{\sqrt{2\pi}} \Xi(t) = \left( \mathcal{M}_{1/2} K \right)(t).$$
Esto demuestra que la función $\Xi(t)$ sobre la línea crítica es el objeto analítico espectral obtenido mediante la imagen unitaria del núcleo $K$ bajo el isomorfismo de Mellin $\mathcal{M}_{1/2}$. $\blacksquare$ ◼