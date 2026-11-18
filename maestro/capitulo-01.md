# Capítulo 1: Fundamentos Geométricos y Estructura Espectral del Operador Laplace-Beltrami Canónico

## 1.1 Estructura Métrica y Espacio de Hilbert Intrínseco

Sea $M = (0, \infty)$ una variedad diferencial unidimensional orientada, conexa y no compacta. Se dota a $M$ con la métrica riemanniana $g$ definida en coordenadas locales $u \in (0, \infty)$ mediante el tensor
$$g(u) = a^2 (1 + u^2) \, du \otimes du, \quad a \in \mathbb{R}^+.$$

La función determinante métrica escalar es $g_{11}(u) = a^2(1 + u^2)$, con métrica inversa $g^{11}(u) = \frac{1}{a^2(1 + u^2)}$. La forma de volumen riemanniana canónica inducida por $g$ sobre $M$ es $\omega_g = \sqrt{\det g(u)} \, du = a\sqrt{1 + u^2} \, du$. La medida de Borel positiva intrínseca asociada es $d\mu_g(u) = a\sqrt{1 + u^2} \, du$.

Definimos el espacio de Hilbert sesquilineal intrínseco $\mathcal{H} := L^2(M, d\mu_g)$, constituido por las clases de equivalencia de funciones medibles $f: M \to \mathbb{C}$ integrables al cuadrado respecto a $d\mu_g$:
$$\|f\|_{\mathcal{H}}^2 = \int_0^\infty |f(u)|^2 a\sqrt{1 + u^2} \, du < \infty,$$
equipado con el producto escalar
$$\langle f_1, f_2 \rangle_{\mathcal{H}} = \int_0^\infty f_1(u) \overline{f_2(u)} a\sqrt{1 + u^2} \, du.$$

El operador diferencial no acotado de Laplace-Beltrami $\Delta_g$ actuando sobre funciones $f \in C^\infty(M)$ adopta la expresión analítica
$$\Delta_g f(u) = \frac{1}{a\sqrt{1+u^2}} \frac{d}{du} \left( \frac{1}{a\sqrt{1+u^2}} \frac{df}{du} \right).$$

Definimos el operador diferencial minimal $T_0 : \mathcal{D}(T_0) \subset \mathcal{H} \to \mathcal{H}$ mediante $T_0 f = -\Delta_g f$, con dominio denso $\mathcal{D}(T_0) = C_c^\infty(0, \infty)$.

---

## 1.2 Transformación Isométrica Unitaria

Para determinar las propiedades analíticas y espectrales de $T_0$, introducimos el difeomorfismo suave $\psi: (0, \infty) \to (0, \infty)$ definido por el cambio de variable geodésica
$$x = \psi(u) := \int_0^u a\sqrt{1 + t^2} \, dt = \frac{a}{2} \left( u\sqrt{1+u^2} + \operatorname{arcsinh}(u) \right).$$

Dado que $\frac{dx}{du} = a\sqrt{1 + u^2} > 0$ para todo $u \in (0, \infty)$, el mapeo $\psi$ es un difeomorfismo estrictamente creciente que transforma biyectivamente el intervalo $(0, \infty)$ en $J = (0, \infty)$ y transporta la medida de Borel $d\mu_g(u)$ a la medida de Lebesgue estándar $dx$.

Definimos el operador lineal de transformación $U: L^2(M, d\mu_g) \to L^2(J, dx)$ mediante
$$(U f)(x) = f(\psi^{-1}(x)).$$

---

## 1.3 Teoremas Fundamentales e Isomorfismo Espectral

### Teorema 1.1 (Isometría Unitaria y Transformación del Operador Minimal)
El operador $U: L^2(M, d\mu_g) \to L^2(J, dx)$ es un isomorfismo unitario de espacios de Hilbert. Además, el operador transformado $H_0 := U T_0 U^{-1}$ actuando en $L^2(J, dx)$ con dominio $\mathcal{D}(H_0) = C_c^\infty(J)$ es el operador diferencial simétrico
$$H_0 \varphi(x) = -\frac{d^2 \varphi}{dx^2}(x), \quad \varphi \in C_c^\infty(J).$$

#### Demostración
Para verificar la conservación de la estructura Hilbertiana bajo $U$, sean $f_1, f_2 \in L^2(M, d\mu_g)$. Mediante la sustitución $x = \psi(u)$, para la cual $dx = a\sqrt{1+u^2} \, du$, evaluamos el producto escalar en $L^2(J, dx)$:
$$\langle U f_1, U f_2 \rangle_{L^2(J, dx)} = \int_0^\infty f_1(\psi^{-1}(x)) \overline{f_2(\psi^{-1}(x))} \, dx = \int_0^\infty f_1(u) \overline{f_2(u)} a\sqrt{1+u^2} \, du = \langle f_1, f_2 \rangle_{\mathcal{H}}.$$
Por lo tanto, $U$ es una isometría suprayectiva, lo que garantiza que $U$ es unitario y $U^* = U^{-1}$.

Para calcular la acción explícita de $H_0 = U T_0 U^{-1}$, sea $\varphi \in C_c^\infty(J)$ y sea $f = U^{-1}\varphi = \varphi \circ \psi \in C_c^\infty(M)$. Aplicando la regla de la cadena:
$$\frac{df}{du}(u) = \varphi'(\psi(u)) \frac{d\psi}{du}(u) = \varphi'(\psi(u)) \cdot a\sqrt{1+u^2}.$$
Sustituyendo esta derivada en la expresión del operador de Laplace-Beltrami:
$$\frac{1}{a\sqrt{1+u^2}} \frac{df}{du}(u) = \varphi'(\psi(u)).$$
Diferenciando una vez más con respecto a $u$:
$$\frac{d}{du}\left( \frac{1}{a\sqrt{1+u^2}} \frac{df}{du}(u) \right) = \frac{d}{du} \left( \varphi'(\psi(u)) \right) = \varphi''(\psi(u)) \cdot a\sqrt{1+u^2}.$$
Multiplicando por el factor métrico exterior $(a\sqrt{1+u^2})^{-1}$:
$$-\Delta_g f(u) = -\frac{1}{a\sqrt{1+u^2}} \left( \varphi''(\psi(u)) \cdot a\sqrt{1+u^2} \right) = -\varphi''(\psi(u)).$$
Finalmente, aplicando la transformación $U$:
$$(H_0 \varphi)(x) = (U T_0 U^{-1} \varphi)(x) = (T_0 f)(\psi^{-1}(x)) = -\varphi''(x).$$
Esto completa la demostración del Teorema 1.1.

---

### Teorema 1.2 (Extensión Autoadjunta de Friedrichs y Caracterización Espectral)
El operador minimal $T_0$ en $\mathcal{H} = L^2(M, d\mu_g)$ admite una única extensión autoadjunta $T_F = T_F^*$ correspondiente a la condición de frontera homogénea de Dirichlet en $u=0$. El dominio de $T_F$ es
$$\mathcal{D}(T_F) = \left\{ f \in \mathcal{H} \;\middle|\; f, \Delta_g f \in \mathcal{H}, \; \lim_{u \to 0^+} f(u) = 0 \right\}.$$
El espectro de $T_F$ es puramente continuo e igual a $\sigma(T_F) = \sigma_{ac}(T_F) = [0, \infty)$, con espectro puntual vacío $\sigma_p(T_F) = \emptyset$.

#### Demostración
Puesto que $U: \mathcal{H} \to L^2(J, dx)$ es un isomorfismo unitario, los índices de deficiencia y la estructura espectral de $T_0$ son idénticos a los del operador $H_0 = -d^2/dx^2$ en $C_c^\infty(0, \infty) \subset L^2(0, \infty, dx)$.

Para $\lambda \in \mathbb{C} \setminus \mathbb{R}$, las soluciones de la ecuación diferencial formal del adjunto $(H_0^* - \lambda I) \phi = 0$ son de la forma $\phi(x) = c_1 e^{i\sqrt{\lambda}x} + c_2 e^{-i\sqrt{\lambda}x}$.
Elegida la rama de la raíz cuadrada tal que $\operatorname{Im}(\sqrt{\lambda}) > 0$, la función $x \mapsto e^{i\sqrt{\lambda}x}$ pertenece a $L^2(0, \infty)$, mientras que $x \mapsto e^{-i\sqrt{\lambda}x}$ no es de cuadrado integrable en $+\infty$. En consecuencia, el espacio de deficiencia $N_\lambda = \operatorname{Ker}(H_0^* - \lambda I)$ satisface $\dim N_\lambda = 1$ para todo $\lambda \in \mathbb{C} \setminus \mathbb{R}$.

Dado que los índices de deficiencia de $H_0$ son $(1, 1)$, las extensiones autoadjuntas de $H_0$ están parametrizadas por la condición de frontera en la frontera regular $x = 0$. La extensión de Friedrichs $H_F$ está definida por la condición de Dirichlet $\varphi(0) = 0$, determinando el dominio
$$\mathcal{D}(H_F) = \left\{ \varphi \in H^2(0, \infty) \;\middle|\; \varphi(0) = 0 \right\}.$$
Por equivalencia unitaria, $\mathcal{D}(T_F) = U^{-1}\mathcal{D}(H_F)$, lo que demuestra la caracterización explícita de $\mathcal{D}(T_F)$.

Para determinar el espectro, consideramos la transformada senoidal de Fourier $\mathcal{F}_s: L^2(0, \infty, dx) \to L^2(0, \infty, dk)$, definida como el límite en norma $L^2$ de
$$(\mathcal{F}_s \varphi)(k) = \sqrt{\frac{2}{\pi}} \int_0^\infty \varphi(x) \sin(kx) \, dx.$$
El operador $\mathcal{F}_s$ es un operador unitario que satisface $(\mathcal{F}_s H_F \varphi)(k) = k^2 (\mathcal{F}_s \varphi)(k)$ para todo $\varphi \in \mathcal{D}(H_F)$. Por consiguiente, $H_F$ (y en consecuencia $T_F$) es unitariamente equivalente al operador de multiplicación por la función $M(k) = k^2$ en $L^2(0, \infty, dk)$. Puesto que la medida de la imagen inversa de cualquier punto singular bajo $M(k)$ es nula respecto a la medida de Lebesgue, el operador no posee valores propios ($\sigma_p(T_F) = \emptyset$) y su espectro es puramente continuo, coincidiendo con el rango esencial de $M(k)$:
$$\sigma(T_F) = \sigma_{ac}(T_F) = [0, \infty).$$
Esto concluye la demostración del Teorema 1.2. ◼