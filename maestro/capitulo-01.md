# Capítulo 1: Geometría Métrico-Espectral y Asintótica de la Subvariedad de Ovillo en $\mathbb{R}^4$

## 1.1 Introducción y Parametrización Geométrica

El soporte geométrico para el estudio espectral del modelo de la Hipótesis de Riemann se fundamenta en la construcción de una subvariedad bidimensional inmersa en $\mathbb{R}^4$, denominada *subvariedad de ovillo*. Definimos formalmente la aplicación suave $\Psi: [0, U] \times [-\epsilon, \epsilon] \to \mathbb{R}^4$, para constantes fijas $a > 0$, $U > 0$ y $\epsilon > 0$, dada por:

$$\Psi(u, v) = \left(au\cos u,\, au\sin u,\, v\cos\left(\frac{u}{2}\right),\, v\sin\left(\frac{u}{2}\right)\right).$$

La imagen $\Sigma_U = \Psi([0, U] \times [-\epsilon, \epsilon])$ define una superficie reglada y helicoidal con torsión transversal. La curva central o *spine* de la subvariedad se obtiene al restringir el parámetro transversal $v = 0$:

$$\gamma(u) = \Psi(u, 0) = (au\cos u,\, au\sin u,\, 0,\, 0),$$

la cual constituye una espiral plana de Arquímedes contenida en el subespacio bidimensional $\mathbb{R}^2 \times \{(0,0)\}$. La rotación en el plano $x_3$-$x_4$ dada por la coordenada $u/2$ introduce la estructura no trivial de empaquetamiento geométrico de la variedad.

## 1.2 Primera Forma Fundamental y Ortogonalidad Métrica

La estructura métrica inducida sobre $\Sigma_U$ a partir del producto escalar euclídeo canónico de $\mathbb{R}^4$ se deriva calculando las derivadas parciales de la parametrización $\Psi(u,v)$:

$$\partial_u \Psi(u,v) = \left(a(\cos u - u\sin u),\, a(\sin u + u\cos u),\, -\frac{v}{2}\sin\left(\frac{u}{2}\right),\, \frac{v}{2}\cos\left(\frac{u}{2}\right)\right),$$

$$\partial_v \Psi(u,v) = \left(0,\, 0,\, \cos\left(\frac{u}{2}\right),\, \sin\left(\frac{u}{2}\right)\right).$$

Los componentes del tensor métrico inducido $g_{ij} = \langle \partial_i \Psi, \partial_j \Psi \rangle$ adoptan la forma exacta:

$$g_{uu}(u,v) = \|\partial_u \Psi\|^2 = a^2(\cos u - u\sin u)^2 + a^2(\sin u + u\cos u)^2 + \frac{v^2}{4}\left(\sin^2\frac{u}{2} + \cos^2\frac{u}{2}\right) = a^2(1+u^2) + \frac{v^2}{4},$$

$$g_{uv}(u,v) = \langle \partial_u \Psi, \partial_v \Psi \rangle = -\frac{v}{2}\sin\left(\frac{u}{2}\right)\cos\left(\frac{u}{2}\right) + \frac{v}{2}\cos\left(\frac{u}{2}\right)\sin\left(\frac{u}{2}\right) = 0,$$

$$g_{vv}(u,v) = \|\partial_v \Psi\|^2 = \cos^2\left(\frac{u}{2}\right) + \sin^2\left(\frac{u}{2}\right) = 1.$$

La anulación idéntica del componente cruzado $g_{uv} = 0$ demuestra que el sistema de coordenadas $(u,v)$ es estrictamente ortogonal sobre toda la subvariedad $\Sigma_U$. En consecuencia, el determinante del tensor métrico es $\det(g) = g_{uu} g_{vv} = a^2(1+u^2) + \frac{v^2}{4}$, lo que define el elemento de área Riemanniano:

$$dA = \sqrt{a^2(1+u^2) + \frac{v^2}{4}}\, du \wedge dv.$$

## 1.3 Geometría Asintótica y Curvatura Extrínseca de la Curva Spine

El estudio de la curvatura extrínseca $\kappa(u)$ de la curva spine $\gamma(u)$ resulta fundamental para caracterizar el decaimiento asintótico de las perturbaciones geométricas. El vector velocidad $\gamma'(u)$ y el vector aceleración $\gamma''(u)$ satisfacen:

$$\|\gamma'(u)\| = a\sqrt{1+u^2}, \quad \|\gamma'(u) \wedge \gamma''(u)\| = a^2(2+u^2).$$

La curvatura extrínseca diferencial exacta de $\gamma(u)$ en $\mathbb{R}^4$ viene dada por la relación:

$$\kappa(u) = \frac{\|\gamma'(u) \wedge \gamma''(u)\|}{\|\gamma'(u)\|^3} = \frac{a^2(2+u^2)}{a^3(1+u^2)^{3/2}} = \frac{2+u^2}{a(1+u^2)^{3/2}}.$$

Para reparametrizar la geometría en términos de la coordenada natural de longitud de arco $s(u)$, integramos el elemento de línea:

$$s(u) = \int_0^u \|\gamma'(t)\| dt = a \int_0^u \sqrt{1+t^2}\, dt = \frac{a}{2}\left(u\sqrt{1+u^2} + \operatorname{arcsinh}(u)\right).$$

Para valores asintóticos de $u \to \infty$, la relación longitud de arco-parámetro admite la expansión $s(u) = \frac{a}{2}u^2 + \mathcal{O}(\ln u)$. Invirtiendo esta relación obtenemos $u(s) = \sqrt{\frac{2s}{a}} + \mathcal{O}(s^{-1/2} \ln s)$. Sustituyendo $u(s)$ en la expresión de $\kappa(u)$, derivamos el comportamiento asintótico estricto:

$$\kappa(s) = \frac{1}{\sqrt{2as}} + \mathcal{O}\left(s^{-3/2}\right) \quad \text{cuando } s \to \infty.$$

## 1.4 Operador de Laplace-Beltrami y Estructura Espectral Discreta

Consideramos el operador diferencial de Laplace-Beltrami $\Delta_\gamma$ restringido a la curva spine $\gamma(u)$, actuando sobre el espacio de Hilbert $L^2([0, U], \sqrt{g_u} du)$ con $g_u = g_{uu}(u,0) = a^2(1+u^2)$:

$$\Delta_\gamma = -\frac{1}{\sqrt{g_u}} \frac{d}{du} \left( \frac{1}{\sqrt{g_u}} \frac{d}{du} \right).$$

Mediante el difeomorfismo de longitud de arco $s: [0, U] \to [0, S(U)]$, definimos el operador unitario $U: L^2([0, U], \sqrt{g_u} du) \to L^2([0, S(U)], ds)$ dado por $(U\psi)(s) = \psi(u(s))$. La transformación por conjugación unitaria satisface:

$$\tilde{\Delta} = U \Delta_\gamma U^* = -\frac{d^2}{ds^2}.$$

Equipado con condiciones de contorno de Dirichlet homogéneas $\psi(0) = \psi(S(U)) = 0$, el operador $\tilde{\Delta}$ es un operador de Sturm-Liouville regular sobre el intervalo compacto $[0, S(U)]$. Por el Teorema Espectral para operadores compactos autoadjuntos aplicados a su resolvente $(-\frac{d^2}{ds^2})^{-1}$, se concluye que $\Delta_\gamma$ posee espectro puramente puntual, discreto y estrictamente positivo:

$$\sigma(\Delta_\gamma) = \left\{ \lambda_n = \left(\frac{n\pi}{S(U)}\right)^2 \right\}_{n=1}^\infty, \quad S(U) = \frac{a}{2}\left(U\sqrt{1+U^2} + \operatorname{arcsinh}(U)\right).$$

Las autofunciones ortonormales correspondientes en la coordenada de longitud de arco son:

$$\psi_n(s) = \sqrt{\frac{2}{S(U)}}\sin\left(\frac{n\pi s}{S(U)}\right), \quad n \ge 1,$$

lo que completa rigurosamente la caracterización métrica y la base espectral fundamental del modelo geométrico. ◼