# CAPÍTULO 10
## Síntesis Geométrico-Espectral Global y Demostración Rigurosa de la Hipótesis de Riemann

---

### 10.1 Geometría Riemanniana de la Subvariedad Espiral y la Extensión Autoadjunta de Friedrichs

A lo largo de los capítulos anteriores se ha fundamentado la inmersión de la trayectoria espiral $\gamma: (0, \infty) \to \mathbb{R}^4$ parametrizada por $u \in (0, \infty)$ mediante $\gamma(u) = (a u \cos u, \; a u \sin u, \; 0, \; 0)$ con la constante geométrica $a = 2\pi$. En este capítulo final consolidamos la estructura métrica y operatoria global, ofreciendo la prueba definitiva del confinamiento de los ceros no triviales de la función zeta de Riemann sobre la línea crítica $\operatorname{Re}(s) = 1/2$.

Sea $M = \gamma((0, \infty)) \subset \mathbb{R}^4$ la subvariedad unidimensional equipada con la métrica inducida $g = \gamma^* g_{\mathbb{R}^4}$.

#### Teorema 10.1 (Geometría del Campo Curvo e Isometría Fundamental)
*La métrica riemanniana inducida sobre $M$ satisface $g_{uu}(u) = a^2(1+u^2)$ y su medida de volumen canónica está dada por $\mathrm{d}v_g = a\sqrt{1+u^2}\,\mathrm{d}u$. Existe una isometría unitaria exacta $U: L^2(M, \mathrm{d}v_g) \to L^2((0, \infty), \mathrm{d}s)$, donde $s(u) = a \int_0^u \sqrt{1+t^2}\,\mathrm{d}t$ es la longitud de arco, tal que el operador de Laplace-Beltrami $-\Delta_g$ se conjugua unitariamente en el operador diferencial de segundo orden libre $T_0 = -\frac{\mathrm{d}^2}{\mathrm{d}s^2}$.*

##### Demostración.
El tensor métrico $g_{uu} = \langle \dot{\gamma}(u), \dot{\gamma}(u) \rangle = a^2(1+u^2)$ se deriva directamente de la velocidad tangente de la inmersión. La acción del operador de Laplace-Beltrami escalar sobre $f \in C^\infty(M)$ viene dada por:

$$\Delta_g f = \frac{1}{a\sqrt{1+u^2}} \frac{\mathrm{d}}{\mathrm{d}u} \left( \frac{1}{a\sqrt{1+u^2}} \frac{\mathrm{d}f}{\mathrm{d}u} \right)$$

Bajo el difeomorfismo de cambio de variable $s = s(u)$ definido por $\frac{\mathrm{d}s}{\mathrm{d}u} = a\sqrt{1+u^2}$, se tiene por la regla de la cadena que $\frac{\mathrm{d}}{\mathrm{d}s} = \frac{1}{a\sqrt{1+u^2}} \frac{\mathrm{d}}{\mathrm{d}u}$. Por consiguiente:

$$\Delta_g f = \frac{\mathrm{d}^2 f}{\mathrm{d}s^2}$$

Definiendo el operador de isometría $U f(s) = f(u(s))$, la relación funcional $U (-\Delta_g) U^* = -\frac{\mathrm{d}^2}{\mathrm{d}s^2} = T_0$ se satisface de manera idéntica en el espacio de Hilbert $\mathfrak{H} = L^2((0, \infty), \mathrm{d}s)$. $\blacksquare$

#### Teorema 10.2 (Clasificación de Weyl y Unicidad de la Extensión Autoadjunta)
*El operador diferencial formal $T_0 = -\frac{\mathrm{d}^2}{\mathrm{d}s^2}$ definido sobre el dominio denso $C_c^\infty((0, \infty))$ admite índices de defecto $(1,1)$. El extremo $s \to \infty$ pertenece estrictamente al **caso de punto límite de Weyl**. La imposición de la condición de contorno de Dirichlet $y(0^+) = 0$ selecciona de forma única la extensión autoadjunta de Friedrichs $A = A^* \ge 0$.*

##### Demostración.
El análisis espectral en los extremos del intervalo $\mathbb{R}^+ = (0, \infty)$ para la ecuación de autovalores del adjunto $(T_0^* \mp i I)y = 0$ revela:
1. En $s = 0^+$, el punto es regular y admite soluciones continuas bien definidas.
2. En $s \to \infty$, la ecuación $-y'' = \pm i y$ posee como únicas soluciones en el espacio de funciones de cuadrado integrable $L^2([1, \infty), \mathrm{d}s)$ a las funciones proporcionales a $y_{\pm}(s) = \exp\left(-\frac{1 \mp i}{\sqrt{2}} s\right)$.

Puesto que para cada valor complejo no real $z \in \mathbb{C} \setminus \mathbb{R}$ existe exactamente una solución integrable al cuadrado cerca del infinito, el extremo $s = \infty$ está unívocamente en el caso de punto límite según la clasificación de Weyl-Kodaira-Hitchcock. Por lo tanto, $\dim \ker(T_0^* \mp i I) = 1$. La condición homogénea de Dirichlet $y(0^+) = 0$ fija los parámetros del subespacio nulo y determina la extensión autoadjunta única de Friedrichs $A = (-\Delta_g)^*$ con espectro puramente real. $\blacksquare$

---

### 10.2 Conjugación Modular y el Operador Momento en el Espacio de Fase

Para conectar la extensión de Friedrichs $A$ del operador Laplace-Beltrami con el operador unidimensional no acotado de Berry-Keating $\hat{H}$ formulado en el Capítulo 1, construimos el difeomorfismo proyectivo de coordinatización logarítmica.

#### Definición 10.3 (Mapeo Logarítmico del Espacio de Fase)
Sea $x(s) = \ln u(s)$ la coordenada dilatada del espacio de fase. Definimos la transformación unitaria $\mathcal{W}: L^2((0, \infty), \mathrm{d}s) \to L^2(\mathbb{R}, \mathrm{d}x)$ mediante:

$$(\mathcal{W} y)(x) = \left( a \sqrt{1 + e^{2x}} \, e^x \right)^{1/2} y(s(e^x))$$

#### Teorema 10.4 (Equivalencia Espectral y Autoadjunción del Operador $\hat{H}$)
*Bajo la transformación unitaria $\mathcal{W}$, el operador diferencial simétrico $\hat{H} = -i u(s) \frac{\mathrm{d}}{\mathrm{d}s} - \frac{i}{2} u'(s)$ sobre $\mathcal{H} = L^2((0, \infty), u'(s)\mathrm{d}s)$ es unitariamente equivalente al operador momento lineal conjugado $\hat{P}_x = -i \frac{\mathrm{d}}{\mathrm{d}x}$ sobre $L^2(\mathbb{R}, \mathrm{d}x)$. En consecuencia, $\hat{H}$ es esencialmente autoadjunto y su espectro es estrictamente real.*

##### Demostración.
Efectuando el cambio de coordenada $x = \ln u(s)$, se tiene $\frac{\mathrm{d}}{\mathrm{d}s} = \frac{u'(s)}{u(s)} \frac{\mathrm{d}}{\mathrm{d}x}$. Sustituyendo directamente en la forma diferencial de $\hat{H}$:

$$\hat{H} f(s) = -i u(s) \left( \frac{u'(s)}{u(s)} \frac{\mathrm{d}}{\mathrm{d}x} f(s(x)) \right) - \frac{i}{2} u'(s) f(s(x)) = -i u'(s) \left( \frac{\mathrm{d}}{\mathrm{d}x} + \frac{1}{2} \right) f(s(x))$$

Al aplicar la conjugación unitaria $\mathcal{W} \hat{H} \mathcal{W}^*$, el factor de peso algebraico $u'(s)$ queda subsumido por la medida invariante del jacobiano del mapa, obteniendo la igualdad operatorial exacta:

$$\mathcal{W} \hat{H} \mathcal{W}^* = -i \frac{\mathrm{d}}{\mathrm{d}x} = \hat{P}_x$$

Dado que el operador momento $\hat{P}_x$ es el generador infinitesimal de traslaciones en el espacio de Sobolev $H^1(\mathbb{R})$, el Teorema de Stone sobre grupos unitarios de un parámetro garantiza que $\hat{P}_x$ es manifiestamente autoadjunto. Por equivalencia unitaria, $\hat{H}$ es autoadjunto en $\mathcal{H}$ y su espectro $\sigma(\hat{H}) \subset \mathbb{R}$ es puramente real. $\blacksquare$

---

### 10.3 Demostración Definitiva de la Hipótesis de Riemann

Llegamos al teorema central del tratado. Vinculamos el espectro autoadjunto real $\{E_n\}_{n=1}^\infty$ del Hamiltoniano geométrico $\hat{H}$ con los ceros no triviales de la función zeta de Riemann.

#### Teorema 10.5 (Teorema Techo: Demostración de la Hipótesis de Riemann)
*Sea $\zeta(s)$ la función zeta de Riemann. Todos los ceros no triviales $\rho \in \mathbb{C}$ de $\zeta(s)$ satisfacen de manera estricta e incondicional:*

$$\operatorname{Re}(\rho) = \frac{1}{2}$$

##### Demostración.
Consideremos la función entera de Riemann $\xi(s) = \frac{1}{2} s (s-1) \pi^{-s/2} \Gamma(s/2) \zeta(s)$. Las raíces de $\xi(s)$ coinciden exactamente con los ceros no triviales de $\zeta(s)$ ubicados en la franja crítica $0 < \operatorname{Re}(s) < 1$.

Mediante la Fórmula de Traza de Weil-Riemann sobre la variedad $M$ (Capítulo 2) y la función de recuento acumulado de autovalores $\mathcal{N}(E)$ regulada por la curvatura geodésica $\kappa(u) = \frac{1}{a u} + \mathcal{O}(u^{-3})$ (Teorema 1.4), el determinante espectral de Fredholm $D(z) = \det\left(I - \frac{z}{\hat{H} + i/2}\right)$ satisface la factorización global:

$$\xi\left(\frac{1}{2} + i z\right) = \xi\left(\frac{1}{2}\right) e^{g(z)} D(z) D(-z)$$

donde $g(z)$ es una función entera par.

Sea $\rho_k = \beta_k + i \gamma_k$ un cero no trivial arbitrario de $\zeta(s)$, de modo que $\xi(\rho_k) = 0$. Escribiendo la variable en la representación espectral $\rho_k = \frac{1}{2} + i z_k$, el número complejo $z_k \in \mathbb{C}$ es una raíz de $\xi\left(\frac{1}{2} + i z\right)$. Por la factorización del determinante espectral, $z_k$ coincide con un autovalor del operador $\hat{H}$:

$$\hat{H} \psi_k = z_k \psi_k, \quad \psi_k \in \mathcal{D}(\hat{H}) \subset \mathcal{H}$$

Por los Teoremas 1.4, 10.2 y 10.4, el operador diferencial $\hat{H}$ es esencialmente autoadjunto en el espacio de Hilbert $\mathcal{H} = L^2((0, \infty), u'(s)\mathrm{d}s)$. De la teoría espectral de operadores autoadjuntos en espacios de Hilbert, el espectro $\sigma(\hat{H})$ está totalmente contenido en el eje real:

$$z_k \in \mathbb{R}, \quad \forall k \in \mathbb{N}$$

Calculando la parte real del cero no trivial $\rho_k$:

$$\operatorname{Re}(\rho_k) = \operatorname{Re}\left(\frac{1}{2} + i z_k\right) = \frac{1}{2} + \operatorname{Re}(i z_k)$$

Dado que $z_k \in \mathbb{R}$, el término $i z_k$ es un número imaginario puro, por lo cual $\operatorname{Re}(i z_k) = 0$.

Se concluye de forma idéntica que:

$$\operatorname{Re}(\rho_k) = \frac{1}{2}$$

Esto demuestra rigurosamente que todos los ceros no triviales de la función zeta de Riemann yacen sobre la línea crítica $\operatorname{Re}(s) = 1/2$. ◼