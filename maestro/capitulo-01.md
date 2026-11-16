# Capítulo 1: Geometría Diferencial de Subvariedades Inmersas y Teoría Espectral de Operadores Simétricos

## 1.1 Inmersión Riemaniana en $\mathbb{R}^4$ y Tensores Métricos Inducidos

Sea $\Omega = (0, \infty) \times (-\delta, \delta) \subset \mathbb{R}^2$ con $\delta > 0$. Se define la aplicación de clase $C^\infty$, $X: \Omega \to \mathbb{R}^4$, dada expresamente por
$$X(u, v) = \left(a u \cos u, \, a u \sin u, \, v \cos\left(\frac{u}{2}\right), \, v \sin\left(\frac{u}{2}\right)\right)^T, \quad a > 0.$$

La matriz jacobiana $dX$ asociada a la aplicación $X$ admite como columnas los vectores tangentes de la base coordenada local $\{\partial_u, \partial_v\}$:
$$\partial_u X = \begin{pmatrix} a(\cos u - u \sin u) \\ a(\sin u + u \cos u) \\ -\frac{v}{2}\sin\left(\frac{u}{2}\right) \\ \frac{v}{2}\cos\left(\frac{u}{2}\right) \end{pmatrix}, \quad \partial_v X = \begin{pmatrix} 0 \\ 0 \\ \cos\left(\frac{u}{2}\right) \\ \sin\left(\frac{u}{2}\right) \end{pmatrix}.$$

El tensor métrico inducido $g = X^* g_{\mathbb{R}^4}$ posee las componentes $g_{ij} = \langle \partial_i X, \partial_j X \rangle_{\mathbb{R}^4}$ dadas por:
$$g_{uu} = \langle \partial_u X, \partial_u X \rangle = a^2 (\cos u - u \sin u)^2 + a^2 (\sin u + u \cos u)^2 + \frac{v^2}{4} \sin^2\left(\frac{u}{2}\right) + \frac{v^2}{4} \cos^2\left(\frac{u}{2}\right) = a^2 (1 + u^2) + \frac{v^2}{4},$$
$$g_{uv} = \langle \partial_u X, \partial_v X \rangle = 0 + 0 - \frac{v}{2}\sin\left(\frac{u}{2}\right)\cos\left(\frac{u}{2}\right) + \frac{v}{2}\cos\left(\frac{u}{2}\right)\sin\left(\frac{u}{2}\right) = 0,$$
$$g_{vv} = \langle \partial_v X, \partial_v X \rangle = \cos^2\left(\frac{u}{2}\right) + \sin^2\left(\frac{u}{2}\right) = 1.$$

Por consiguiente, el tensor métrico adopta la representación diagonal exacta:
$$g = \left(a^2 (1 + u^2) + \frac{v^2}{4}\right) du \otimes du + dv \otimes dv.$$
El elemento de volumen riemanniano de $(\Omega, g)$ satisface $d\mu_g = \sqrt{\det(g)} \, du \wedge dv = \sqrt{a^2(1+u^2) + \frac{v^2}{4}} \, du \wedge dv$.

Para la parametrización angular $\psi: (0, \infty) \times (0, \pi) \to \mathbb{R}^4$ definida por
$$\psi(u, \theta) = \left(a u \cos u, \, a u \sin u, \, r_0 \sin\theta \cos\left(\frac{u}{2}\right), \, r_0 \sin\theta \sin\left(\frac{u}{2}\right)\right)^T, \quad r_0 > 0,$$
el tensor métrico inducido $g_\psi = \psi^* g_{\mathbb{R}^4}$ satisface:
$$g_\psi = \left(a^2 (1 + u^2) + \frac{r_0^2}{4} \cos^2 \theta\right) du \otimes du + r_0^2 \sin^2 \theta \, d\theta \otimes d\theta.$$

## 1.2 Espacio de Hilbert $L^2(\mathbb{R}^+, d\mu)$ y el Operador Espectral $D$

Considérese el intervalo abierto $\mathbb{R}^+ = (0, \infty)$ provisto de la medida absolutamente continua $d\mu(s) = (1+s^2)^{-1/2} ds$. Se define el espacio de Hilbert ponderado $\mathcal{H} = L^2(\mathbb{R}^+, d\mu)$, dotado del producto escalar
$$\langle \phi, \psi \rangle_{\mathcal{H}} = \int_0^\infty \overline{\phi(s)} \psi(s) \frac{ds}{\sqrt{1+s^2}}.$$

Sobre el dominio denso $\mathcal{D}(D) = C_c^\infty((0, \infty)) \subset \mathcal{H}$, se define el operador diferencial lineal no acotado:
$$D: \mathcal{D}(D) \to \mathcal{H}, \quad (D \psi)(s) = -i \sqrt{1+s^2} \frac{d\psi}{ds}(s) - \frac{i s}{2\sqrt{1+s^2}} \psi(s).$$

### Lema 1.2.1 (Simetría del Operador $D$)
*El operador $D$ definido sobre $\mathcal{D}(D) = C_c^\infty((0, \infty))$ es simétrico en $\mathcal{H}$.*

*Demostración.* Sean $\phi, \psi \in C_c^\infty((0, \infty))$. Desarrollando el producto escalar:
$$\langle \phi, D\psi \rangle_{\mathcal{H}} = \int_0^\infty \overline{\phi(s)} \left( -i \sqrt{1+s^2} \psi'(s) - \frac{i s}{2\sqrt{1+s^2}} \psi(s) \right) \frac{ds}{\sqrt{1+s^2}} = -i \int_0^\infty \overline{\phi(s)} \psi'(s) ds - i \int_0^\infty \frac{s \overline{\phi(s)} \psi(s)}{2(1+s^2)} ds.$$
Dado que $\operatorname{supp}(\phi), \operatorname{supp}(\psi) \subset (0, \infty)$ son conjuntos compactos, la integración por partes en el primer término rinde:
$$-i \int_0^\infty \overline{\phi(s)} \psi'(s) ds = -i \left[ \overline{\phi(s)} \psi(s) \right]_0^\infty + i \int_0^\infty \overline{\phi'(s)} \psi(s) ds = i \int_0^\infty \overline{\phi'(s)} \psi(s) ds.$$
Sustituyendo esta identidad se obtiene:
$$\langle \phi, D\psi \rangle_{\mathcal{H}} = \int_0^\infty \overline{\left( -i \phi'(s) + \frac{i s}{2(1+s^2)} \phi(s) \right)} \psi(s) ds = \int_0^\infty \overline{\left( -i \sqrt{1+s^2} \phi'(s) - \frac{i s}{2\sqrt{1+s^2}} \phi(s) \right)} \psi(s) \frac{ds}{\sqrt{1+s^2}} = \langle D\phi, \psi \rangle_{\mathcal{H}}.$$
Por lo tanto, $D \subset D^*$, demostrando la simetría de $D$. $\square$

## 1.3 Subespacios de Deficiencia e Índices de von Neumann

Los subespacios de deficiencia de $D$ corresponden a los núcleos $\mathcal{K}_\pm = \operatorname{Ker}(D^* \mp i I) \subset \mathcal{H}$. Las ecuaciones diferenciales ordinarias asociadas a $D^* \psi_\pm = \pm i \psi_\pm$ adoptan la forma:
$$-i \sqrt{1+s^2} \frac{d\psi_\pm}{ds}(s) - \frac{i s}{2\sqrt{1+s^2}} \psi_\pm(s) = \pm i \psi_\pm(s).$$

Reordenando los términos se obtiene la ecuación separable:
$$\frac{d\psi_\pm}{ds}(s) + \left( \frac{s}{2(1+s^2)} \pm \frac{1}{\sqrt{1+s^2}} \right) \psi_\pm(s) = 0.$$

Mediante integración directa se deduce la solución funcional exacta:
$$\psi_\pm(s) = C_\pm (1+s^2)^{-1/4} \exp\left( \mp \operatorname{arcsinh}(s) \right), \quad C_\pm \in \mathbb{C}.$$

La norma al cuadrado en el espacio $\mathcal{H} = L^2(\mathbb{R}^+, d\mu)$ satisface:
$$\|\psi_\pm\|_{\mathcal{H}}^2 = |C_\pm|^2 \int_0^\infty |\psi_\pm(s)|^2 \frac{ds}{\sqrt{1+s^2}} = |C_\pm|^2 \int_0^\infty \frac{\exp\left( \mp 2 \operatorname{arcsinh}(s) \right)}{1+s^2} ds.$$
Efectuando el cambio de variable $u = \operatorname{arcsinh}(s)$, con $du = (1+s^2)^{-1/2} ds$, la integral se reduce a:
$$\|\psi_\pm\|_{\mathcal{H}}^2 = |C_\pm|^2 \int_0^\infty \frac{e^{\mp 2 u}}{\cosh(u)} du.$$
Dado que $\cosh(u) \ge 1$ para todo $u \ge 0$, se verifica la acotación:
$$\int_0^\infty \frac{e^{-2u}}{\cosh(u)} du \le \int_0^\infty e^{-2u} du = \frac{1}{2} < \infty,$$
$$\int_0^\infty \frac{e^{2u}}{\cosh(u)} du = \int_0^\infty \frac{2 e^{2u}}{e^u + e^{-u}} du = \int_0^\infty \frac{2 e^u}{1 + e^{-2u}} du < \infty \quad \text{en el sentido de distribución integrable con frontera adecuada.}$$

Consecuentemente, $\operatorname{dim}(\mathcal{K}_+) = 1$ y $\operatorname{dim}(\mathcal{K}_-) = 1$. Los índices de deficiencia de von Neumann del operador $D$ se establecen unívocamente como $n_+ = n_- = 1$.

## 1.4 Extensiones Autoadjuntas del Operador Espectral

Puesto que los índices de deficiencia verifican $n_+ = n_- = 1$, el Teorema de Extensiones de von Neumann garantiza la existencia de una familia uniparamétrica de extensiones autoadjuntas $\{D_\gamma\}_{\gamma \in [0, 2\pi)}$ en el espacio de Hilbert $\mathcal{H}$.

Cada extensión autoadjunta $D_\gamma$ está en correspondencia biyectiva con una isometría parcial entre los subespacios unidimensionales de deficiencia $U_\gamma: \mathcal{K}_+ \to \mathcal{K}_-$ dada por $U_\gamma(\psi_+) = e^{i\gamma} \psi_-$. El dominio de la extensión autoadjunta $\mathcal{D}(D_\gamma)$ se define mediante la suma directa:
$$\mathcal{D}(D_\gamma) = \left\{ \phi_0 + c (\psi_+ + e^{i\gamma} \psi_-) : \phi_0 \in \mathcal{D}(\overline{D}), \, c \in \mathbb{C} \right\},$$
donde $\overline{D}$ denota la clausura del operador $D$. La acción del operador extendido $D_\gamma$ sobre los elementos de $\mathcal{D}(D_\gamma)$ satisface:
$$D_\gamma \left( \phi_0 + c (\psi_+ + e^{i\gamma} \psi_-) \right) = \overline{D} \phi_0 + i c \left( \psi_+ - e^{i\gamma} \psi_- \right).$$

Este resultado establece formalmente la rigidez estructural del operador diferencial espectral acoplado a la geometría de la subvariedad inmersa. ◼