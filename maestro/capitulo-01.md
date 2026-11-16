# Capítulo 1: Geometría Métrica y Caracterización Espectral de la Subvariedad de Ovillo en $\mathbb{R}^4$

## 1.1 Introducción y Configuración Variacional

En la construcción del marco geométrico para la resolución de la Hipótesis de Riemann mediante la teoría espectral de operadores diferenciales sobre variedades riemannianas, se define la subvariedad fundamental conocida como la *subvariedad de ovillo*. Consideramos el espacio euclídeo orientable $\mathbb{R}^4$ dotado del producto escalar métrico estándar $\langle \cdot, \cdot \rangle$.

Sea $a > 0$ un parámetro real fijo de escala y $U > 0$ la cota superior del parámetro radial $u$. Definimos la superficie bidimensional sumergida $\Sigma_U \subset \mathbb{R}^4$ mediante la aplicación diferenciable de clase $C^\infty$, $\Psi: [0, U] \times [-\epsilon, \epsilon] \to \mathbb{R}^4$, dada explícitamente por:

$$\Psi(u, v) = \left(au\cos u,\, au\sin u,\, v\cos\left(\frac{u}{2}\right),\, v\sin\left(\frac{u}{2}\right)\right), \quad \epsilon > 0.$$

La curva spine central de la estructura, denotada por $\gamma: [0, U] \to \mathbb{R}^4$, corresponde a la sección plana $v = 0$, a saber $\gamma(u) = \Psi(u, 0) = (au\cos u, au\sin u, 0, 0)$.

## 1.2 Geometría Métrica e Isometría Local

Presentamos a continuación el teorema fundamental que rige las propiedades métricas locales y globales de la subvariedad $\Sigma_U$.

**Teorema 1.1 (Tensor Métrico e Isometría de $\Sigma_U$).**
*La primera forma fundamental $g$ de la superficie $\Sigma_U$ expresada en las coordenadas locales $(u, v)$ es ortogonal y diagonal. Sus componentes adoptan la forma exacta:*
$$g_{uu}(u,v) = a^2(1+u^2) + \frac{v^2}{4}, \quad g_{uv}(u,v) = 0, \quad g_{vv}(u,v) = 1.$$
*El elemento de área Riemanniano inducido es $dA = \sqrt{a^2(1+u^2) + \frac{v^2}{4}}\, du \wedge dv$.*

*Demostración.* Calculamos los vectores tangentes de la base coordenada mediante derivación parcial directa de la aplicación de inmersión $\Psi(u,v)$:
$$\partial_u \Psi = \left(a(\cos u - u\sin u),\, a(\sin u + u\cos u),\, -\frac{v}{2}\sin\frac{u}{2},\, \frac{v}{2}\cos\frac{u}{2}\right),$$
$$\partial_v \Psi = \left(0,\, 0,\, \cos\frac{u}{2},\, \sin\frac{u}{2}\right).$$

Efectuando los productos escalares euclídeos $g_{ij} = \langle \partial_i \Psi, \partial_j \Psi \rangle$:
1. Para la componente $g_{uu}$:
   $$g_{uu} = a^2(\cos u - u\sin u)^2 + a^2(\sin u + u\cos u)^2 + \frac{v^2}{4}\sin^2\frac{u}{2} + \frac{v^2}{4}\cos^2\frac{u}{2} = a^2(1+u^2) + \frac{v^2}{4}.$$
2. Para la componente cruzada $g_{uv}$:
   $$g_{uv} = 0 \cdot a(\cos u - u\sin u) + 0 \cdot a(\sin u + u\cos u) - \frac{v}{2}\sin\frac{u}{2}\cos\frac{u}{2} + \frac{v}{2}\cos\frac{u}{2}\sin\frac{u}{2} = 0.$$
3. Para la componente $g_{vv}$:
   $$g_{vv} = \cos^2\left(\frac{u}{2}\right) + \sin^2\left(\frac{u}{2}\right) = 1.$$

Dado que el determinante del tensor métrico es $\det(g) = g_{uu}g_{vv} - g_{uv}^2 = a^2(1+u^2) + \frac{v^2}{4} > 0$, la forma diferencial de volumen está dada por $dA = \sqrt{\det(g)}\, du \wedge dv$.

## 1.3 Comportamiento Asintótico de la Curvatura Extrínseca

Estudiamos las propiedades geométricas de la curva spine $\gamma(u)$ mediante la parametrización por longitud de arco $s$.

**Teorema 1.2 (Decaimiento Asintótico de la Curvatura).**
*Sea $s(u)$ el parámetro de longitud de arco de la curva central $\gamma(u)$ dado por:*
$$s(u) = \int_0^u \|\gamma'(t)\| dt = \frac{a}{2}\left(u\sqrt{1+u^2} + \operatorname{arcsinh}(u)\right).$$
*La curvatura extrínseca $\kappa(s)$ de $\gamma$ satisface la expansión asintótica estricta:*
$$\kappa(s) = \frac{1}{\sqrt{2as}} + \mathcal{O}\left(s^{-3/2}\right) \quad \text{cuando } s \to \infty.$$

*Demostración.* Para la curva $\gamma(u) = (au\cos u, au\sin u, 0, 0)$, calculamos sus dos primeras derivadas respecto de $u$:
$$\gamma'(u) = a(\cos u - u\sin u,\, \sin u + u\cos u,\, 0,\, 0),$$
$$\gamma''(u) = a(-2\sin u - u\cos u,\, 2\cos u - u\sin u,\, 0,\, 0).$$

La velocidad escalar es $\|\gamma'(u)\| = a\sqrt{1+u^2}$. La norma del bivector de velocidad y aceleración resulta en:
$$\|\gamma'(u) \wedge \gamma''(u)\| = a^2(2+u^2).$$

La curvatura escalar $\kappa(u)$ se expresa exactamente mediante:
$$\kappa(u) = \frac{\|\gamma'(u) \wedge \gamma''(u)\|}{\|\gamma'(u)\|^3} = \frac{a^2(2+u^2)}{a^3(1+u^2)^{3/2}} = \frac{2+u^2}{a(1+u^2)^{3/2}}.$$

Expandiendo $\kappa(u)$ para $u \gg 1$:
$$\kappa(u) = \frac{u^2(1 + 2u^{-2})}{a u^3 (1 + u^{-2})^{3/2}} = \frac{1}{au} \left(1 + 2u^{-2}\right)\left(1 - \frac{3}{2}u^{-2} + \mathcal{O}(u^{-4})\right) = \frac{1}{au} + \mathcal{O}(u^{-3}).$$

A partir de la función de longitud de arco $s(u) = \frac{a}{2}u^2 + \mathcal{O}(\ln u)$, invertimos asintóticamente $u$ en función de $s$:
$$u(s) = \sqrt{\frac{2s}{a}} + \mathcal{O}\left(s^{-1/2}\ln s\right).$$

Sustituyendo $u(s)$ en la expansión de $\kappa(u)$:
$$\kappa(s) = \frac{1}{a \left(\sqrt{\frac{2s}{a}} + \mathcal{O}(s^{-1/2}\ln s)\right)} + \mathcal{O}\left(s^{-3/2}\right) = \frac{1}{\sqrt{2as}} + \mathcal{O}\left(s^{-3/2}\right).$$

## 1.4 Estructura Espectral del Operador de Laplace-Beltrami

Analizamos el operador autoadjunto sobre la curva central inmersa en la subvariedad de ovillo. Consideramos el espacio de Hilbert $L^2([0, U], \sqrt{g_u} du)$ con medida de integración inducida por la métrica $\sqrt{g_u} = a\sqrt{1+u^2}$.

El operador de Laplace-Beltrami restringido a la spine toma la expresión:
$$\Delta_\gamma = -\frac{1}{a\sqrt{1+u^2}} \frac{d}{du} \left( \frac{1}{a\sqrt{1+u^2}} \frac{d}{du} \right).$$

**Teorema 1.3 (Caracterización Espectral Rigurosa).**
*El operador $\Delta_\gamma$ actuando sobre $L^2([0, U], \sqrt{g_u} du)$ equipado con condiciones de contorno de Dirichlet $\psi(0) = \psi(U) = 0$ es estrictamente positivo, autoadjunto y posee espectro puramente discreto:*
$$\sigma(\Delta_\gamma) = \left\{ \lambda_n = \left(\frac{n\pi}{S(U)}\right)^2 \right\}_{n=1}^\infty,$$
*donde $S(U) = \frac{a}{2}\left(U\sqrt{1+U^2} + \operatorname{arcsinh}(U)\right)$ representa la longitud total de la curva spine.*

*Demostración.* Definimos el difeomorfismo de cambio de coordenadas $s: [0, U] \to [0, S(U)]$ mediante $s(u) = \int_0^u a\sqrt{1+t^2}\, dt$. Construimos la aplicación lineal $U: L^2([0, U], \sqrt{g_u} du) \to L^2([0, S(U)], ds)$ dada por $(U\psi)(s) = \psi(u(s))$.

Verificamos que $U$ preserva la norma del espacio de Hilbert:
$$\|U\psi\|_{L^2([0, S(U)])}^2 = \int_0^{S(U)} |\psi(u(s))|^2 ds = \int_0^U |\psi(u)|^2 a\sqrt{1+u^2} du = \|\psi\|_{L^2([0, U], \sqrt{g_u}du)}^2.$$

Por lo tanto, $U$ es una isometría unitaria de espacios de Hilbert. Al transformar el operador $\Delta_\gamma$ mediante esta conjugación unitaria, obtenemos:
$$\tilde{\Delta} = U \Delta_\gamma U^* = -\frac{d^2}{ds^2}.$$

El operador $-\frac{d^2}{ds^2}$ sobre $L^2([0, S(U)], ds)$ sujeto a condiciones homogéneas de Dirichlet es un operador lineal de Sturm-Liouville regular. Su operador inverso resolvente es compacto, simétrico y autoadjunto. Por el Teorema Espectral para operadores compactos de Hilbert-Schmidt, el espectro de $\tilde{\Delta}$ es puramente discreto, puntual y estrictamente positivo.

Las autofunciones ortonormales en el espacio transformado son:
$$\phi_n(s) = \sqrt{\frac{2}{S(U)}} \sin\left(\frac{n\pi s}{S(U)}\right), \quad n \in \mathbb{N}^+,$$
con autovalores exactos correspondientes:
$$\lambda_n = \left(\frac{n\pi}{S(U)}\right)^2.$$

Dado que la conjugación unitaria preserva el espectro, se concluye que $\sigma(\Delta_\gamma) = \sigma(\tilde{\Delta}) = \{\lambda_n\}_{n=1}^\infty$. ◼