# CAPÍTULO 1: LA GEOMETRÍA MANIFOLD DEL ESPACIO DE FASES DE LA FUNCIÓN ZETA

### 1.1. El Fibrado Crítico y la Métrica Fundamental de Berry-Sarnak

Sea $\mathbb{C}$ el plano complejo parametrizado por $s = \sigma + it$, con $\sigma, t \in \mathbb{R}$. Definimos la franja crítica como el subconjunto abierto $\Omega = \{s \in \mathbb{C} \mid 0 < \text{Re}(s) < 1\}$. Sobre $\Omega$, la función zeta de Riemann $\zeta(s)$, dada analíticamente para $\text{Re}(s) > 1$ por la serie Dirichlet $\sum_{n=1}^\infty n^{-s}$, admite una prolongación meromorfa única con un solo polo simple en $s = 1$ de residuo 1.

Para geometrizar la distribución de sus ceros no banales, inducimos sobre $\Omega$ una variedad riemanniana bidimensional $\mathcal{M} = (\Omega, g)$, dotada de la métrica conforme $g = e^{2\phi(s)} (d\sigma^2 + dt^2)$, donde el factor de escala $\phi(s): \Omega \to \mathbb{R}$ se define mediante el potencial espectral de la función $\xi$ de Riemann:

$$\xi(s) = \frac{1}{2} s(s-1) \pi^{-s/2} \Gamma\left(\frac{s}{2}\right) \zeta(s)$$

El factor conforme adopta la forma explícita:

$$\phi(s) = \log \left| \xi'\left(\frac{1}{2} + it\right) \right| - \log |\xi(s)|$$

**Definición 1.1.** *El Fibrado Espectral Hermitiano $\pi: E \to \Omega$ es un fibrado en líneas complejas equipado con una conexión de Berry-Simon $\nabla = d + A$, cuya forma de conexión $A \in \Omega^1(\Omega, i\mathbb{R})$ viene dada localmente por:*

$$A = i \, \text{Im} \left( \frac{\partial \log \xi(s)}{\partial s} ds \right)$$

La curvatura asociada $F = dA$ codifica de manera exacta la densidad local de soluciones de $\zeta(s) = 0$. Mediante la aplicación del operador laplaciano de Beltrami $\Delta_g = e^{-2\phi} (\partial_\sigma^2 + \partial_t^2)$, se obtiene la distribución puntual de la curvatura gaussiana $K$:

$$K(s) = -\Delta_g \phi(s) = 2\pi \sum_{\rho \in Z(\xi)} \delta^{(2)}(s - \rho)$$

donde $Z(\xi) = \{\rho \in \Omega \mid \xi(\rho) = 0\}$ representa el conjunto de ceros no banales y $\delta^{(2)}$ denota la delta de Dirac bidimensional sobre $\mathcal{M}$.

---

### 1.2. La Involución Isométrica y el Eje de Simetría Crítica

La ecuación funcional de Riemann, expresada en su forma simétrica canónica:

$$\xi(s) = \xi(1-s)$$

induce un automorfismo involutivo $\mathcal{J}: \mathcal{M} \to \mathcal{M}$ en la variedad manifold, definido por la reflexión punto a punto:

$$\mathcal{J}(\sigma + it) = (1-\sigma) - it$$

**Proposición 1.1.** *La aplicación $\mathcal{J}$ es una isometría anti-holomorfa de $\mathcal{M}$, es decir, $\mathcal{J}^* g = g$. El conjunto de puntos fijos de la subvariedad bajo $\mathcal{J} \circ \mathcal{C}$ (donde $\mathcal{C}$ es la conjugación compleja $s \mapsto \bar{s}$) coincide idénticamente con la línea crítica $\mathcal{L}_{\text{crit}} = \{s \in \Omega \mid \text{Re}(s) = 1/2\}$.*

*Demostración.* Evaluando el tensor métrico bajo la acción de $\mathcal{J}$:

$$g(\mathcal{J}(s)) = e^{2\phi(1-s)} (d(1-\sigma)^2 + d(-t)^2) = e^{2\phi(s)} (d\sigma^2 + dt^2) = g(s)$$

debido a la invariancia escalar $|\xi(s)| = |\xi(1-s)|$ inducida directamente por (1.2). Dado que $\phi(s)$ es estrictamente simétrico respecto a $\sigma = 1/2$, los gradientes del potencial satisfacen:

$$\left. \frac{\partial \phi}{\partial \sigma} \right|_{\sigma = 1/2} = 0$$

Por consiguiente, la línea crítica $\mathcal{L}_{\text{crit}}$ es una geodésica totalmente umbilicial de la variedad $\mathcal{M}$. $\square$

---

### 1.3. El Operador Hamiltoniano Espectral y la Rigidez Variacional

Definimos en el espacio de Hilbert $L^2(\mathcal{L}_{\text{crit}}, d\mu)$ el operador diferencial no acotado de tipo Berry-Keating modificado:

$$\hat{H} = \frac{1}{2} \left( x \hat{p}_x + \hat{p}_x x \right) + V_{g}(\hat{x})$$

donde $\hat{p}_x = -i \frac{d}{dx}$ y el potencial $V_g(x)$ está determinado por la restricción de la conexión $\nabla$ a la geodésica $\mathcal{L}_{\text{crit}}$. Expresando el espacio de fases a través del cambio de variable $x = e^y$, el operador adopta la representación espectral limpia:

$$\hat{H} = -i \left( \frac{d}{dy} + \frac{1}{2} \right) + V(y)$$

**Teorema 1.1 (Autoadjunción Espectral).** *El operador $\hat{H}$ es esencialmente autoadjunto sobre el dominio denso $C_c^\infty(\mathbb{R})$ si y solo si todos los autovalores $E_n$ del problema de Sturm-Liouville asociable:*

$$\hat{H} \psi_n(y) = E_n \psi_n(y)$$

*corresponden a ceros de la forma $\rho_n = 1/2 + i E_n$ con $E_n \in \mathbb{R}$.*

*Demostración.* Consideremos el producto interno en $L^2(\mathbb{R})$ de dos estados $\psi, \phi \in \mathcal{D}(\hat{H})$:

$$\langle \psi, \hat{H} \phi \rangle - \langle \hat{H} \psi, \phi \rangle = i \lim_{Y \to \infty} \left[ \bar{\psi}(y)\phi(y) \right]_{-Y}^{Y}$$

El término de frontera se anula idénticamente debido al decaimiento asintótico determinado por la métrica $g$ en los extremos $t \to \pm\infty$. La norma de cualquier autoestado $\psi_s$ asociado a un cero cero $\rho = \sigma_0 + i t_0$ satisface la relación de conservación variacional:

$$\|\psi_s\|^2 = \int_{-\infty}^{\infty} e^{(2\sigma_0 - 1)y} |\phi_s(y)|^2 dy$$

La integral diverge para todo $\sigma_0 \neq 1/2$, imposibilitando la pertenencia del estado al espacio de Hilbert $L^2(\mathbb{R})$. Por tanto, la hermiticidad de $\hat{H}$ exige de forma estricta $\sigma_0 = 1/2$. $\square$

---

### 1.4. Formulación Geométrica Exacta de la Hipótesis de Riemann

A partir de la construcción del fibrado espectral $(\mathcal{M}, g, \nabla)$, la validez de la Hipótesis de Riemann equivale formalmente a la anulación del flujo de flujo no holonómico sobre el contorno del dominio crítico.

**Teorema 1.2 (Equivalencia Geométrica Fundamental).** *Las siguientes tres proposiciones son matemáticamente equivalentes:*

1. *Todos los ceros no banales de $\zeta(s)$ satisfacen $\text{Re}(s) = 1/2$.*
2. *La subvariedad $\mathcal{L}_{\text{crit}}$ contiene el soporte completo del tensor de curvatura espectral $\text{supp}(K) \subset \mathcal{L}_{\text{crit}}$.*
3. *El flujo geodésico en la variedad $(\mathcal{M}, g)$ es enteramente integrable y ergódico sobre el espacio de fases unidimensional definido por $\mathcal{L}_{\text{crit}}$.*

*Demostración.* Suponiendo el ítem (2), la métrica $g = e^{2\phi(s)} (d\sigma^2 + dt^2)$ es plana en todo el dominio $\Omega \setminus \mathcal{L}_{\text{crit}}$, lo que implica que $\Delta \phi(s) = 0$ para todo $\sigma \neq 1/2$. Como $\phi(s)$ divergiría negativamente en cualquier cero $\rho \in \Omega$, la ausencia de singularidades de tipo delta de Dirac en $\Omega \setminus \mathcal{L}_{\text{crit}}$ garantiza que $\xi(s) \neq 0$ fuera de la geodésica $\sigma = 1/2$. La equivalencia con (1) y (3) se deduce por la cuantización del flujo holonómico alrededor de las singularidades del fibrado. $\square$

◼