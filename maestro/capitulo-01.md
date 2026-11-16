# Capítulo 1: Fundamentos Geométricos y Estructura Métrico-Espectral de la Subvariedad de Ovillo

## 1.1 Inmersión Cilíndrica y Parametrización de la Variedad $\Sigma_U \subset \mathbb{R}^4$

El marco geométrico fundamental para el modelo espectral de la Hipótesis de Riemann requiere la construcción rigurosa de una subvariedad bidimensional inmersa en $\mathbb{R}^4$, denominada subvariedad de ovillo $\Sigma_U$. Esta estructura proporciona el soporte geométrico no trivial sobre el cual los operadores diferenciales autoadjuntos manifiestan su comportamiento espectral.

Definimos formalmente la aplicación suave de parametrización $\Psi: [0, U] \times [-\epsilon, \epsilon] \to \mathbb{R}^4$ mediante la expresión explícita:
$$\Psi(u, v) = \left(au\cos u,\, au\sin u,\, v\cos\left(\frac{u}{2}\right),\, v\sin\left(\frac{u}{2}\right)\right),$$
donde $a > 0$ representa un parámetro de escala global que rige la tasa de expansión helicoidal, $U > 0$ es la cota superior del rango del parámetro longitudinal $u$, y $\epsilon > 0$ define el semiancho del dominio transversal en el parámetro $v$.

La curva central o espina dorsal de la variedad, denotada por $\gamma: [0, U] \to \mathbb{R}^4$, se obtiene al restringir el parámetro transversal a la sección nula $v = 0$:
$$\gamma(u) = \Psi(u, 0) = (au\cos u,\, au\sin u,\, 0,\, 0).$$
Esta curva constituye una espiral plana inmersa en el subespacio $(x_1, x_2, 0, 0) \cong \mathbb{R}^2 \subset \mathbb{R}^4$, mientras que las componentes asociadas a $v$ introducen un giro de tipo Mebius en el plano ortogonal $(0, 0, x_3, x_4)$.

## 1.2 Derivación del Tensor Métrico y Geometría Intrínsica Local

Para determinar la estructura métrica de la variedad $\Sigma_U$, calculamos el diferencial de la aplicación $\Psi(u,v)$ para obtener la base del espacio tangente $T_{(u,v)}\Sigma_U$ en cualquier punto interior:
$$\partial_u \Psi = \left(a(\cos u - u\sin u),\, a(\sin u + u\cos u),\, -\frac{v}{2}\sin\left(\frac{u}{2}\right),\, \frac{v}{2}\cos\left(\frac{u}{2}\right)\right),$$
$$\partial_v \Psi = \left(0,\, 0,\, \cos\left(\frac{u}{2}\right),\, \sin\left(\frac{u}{2}\right)\right).$$

Los coeficientes de la primera forma fundamental $g_{ij} = \langle \partial_i \Psi, \partial_j \Psi \rangle_{\mathbb{R}^4}$, donde $\langle \cdot, \cdot \rangle_{\mathbb{R}^4}$ denota el producto escalar euclídeo estándar, se evalúan como sigue:

1. **Componente longitudinal $g_{uu}(u,v)$:**
$$g_{uu} = \|\partial_u \Psi\|^2 = a^2(\cos u - u\sin u)^2 + a^2(\sin u + u\cos u)^2 + \frac{v^2}{4}\left(\sin^2\frac{u}{2} + \cos^2\frac{u}{2}\right) = a^2(1+u^2) + \frac{v^2}{4}.$$

2. **Componente de acoplamiento ortogonal $g_{uv}(u,v)$:**
$$g_{uv} = \langle \partial_u \Psi, \partial_v \Psi \rangle = -\frac{v}{2}\sin\left(\frac{u}{2}\right)\cos\left(\frac{u}{2}\right) + \frac{v}{2}\cos\left(\frac{u}{2}\right)\sin\left(\frac{u}{2}\right) = 0.$$

3. **Componente transversal $g_{vv}(u,v)$:**
$$g_{vv} = \|\partial_v \Psi\|^2 = \cos^2\left(\frac{u}{2}\right) + \sin^2\left(\frac{u}{2}\right) = 1.$$

La anulación idéntica del término de acoplamiento $g_{uv} = 0$ establece que el sistema de coordenadas $(u,v)$ es estrictamente ortogonal en toda la variedad. El determinante del tensor métrico resulta:
$$\det(g) = g_{uu} g_{vv} - g_{uv}^2 = a^2(1+u^2) + \frac{v^2}{4}.$$
Consecuentemente, el elemento de área riemanniano inducido viene dado por la 2-forma de volumen $dA = \sqrt{\det(g)}\, du \wedge dv = \sqrt{a^2(1+u^2) + \frac{v^2}{4}}\, du \wedge dv$.

## 1.3 Análisis Asintótico de la Curvatura Extrínseca

Estudiamos el comportamiento geométrico de la curva central $\gamma(u)$ cuando el parámetro $u$ se extiende hacia el infinito. Las derivadas primera y segunda de $\gamma(u)$ son:
$$\gamma'(u) = a(\cos u - u\sin u,\, \sin u + u\cos u,\, 0,\, 0),$$
$$\gamma''(u) = a(-2\sin u - u\cos u,\, 2\cos u - u\sin u,\, 0,\, 0).$$

El módulo del vector velocidad diferencial y el módulo del bivector de velocidad-aceleración vienen dados por:
$$\|\gamma'(u)\| = a\sqrt{1+u^2}, \quad \|\gamma'(u) \wedge \gamma''(u)\| = a^2(2+u^2).$$

La curvatura extrínseca exacta $\kappa(u)$ de la curva espina central se calcula mediante la fórmula clásica diferencial:
$$\kappa(u) = \frac{\|\gamma'(u) \wedge \gamma''(u)\|}{\|\gamma'(u)\|^3} = \frac{a^2(2+u^2)}{a^3(1+u^2)^{3/2}} = \frac{2+u^2}{a(1+u^2)^{3/2}}.$$

Introduciendo la reparametrización por longitud de arco $s(u) = \int_0^u \|\gamma'(t)\| dt$, obtenemos la relación integral explícita:
$$s(u) = \frac{a}{2}\left(u\sqrt{1+u^2} + \operatorname{arcsinh}(u)\right) = \frac{a}{2}u^2 + \mathcal{O}(\ln u) \quad \text{para } u \to \infty.$$

Invirtiendo asintóticamente la relación $s(u)$, determinamos la expansión para la coordenada $u(s)$:
$$u(s) = \sqrt{\frac{2s}{a}} + \mathcal{O}(s^{-1/2} \ln s).$$

Sustituyendo $u(s)$ en la expresión de $\kappa(u)$, deducimos la ley de decaimiento asintótico para la curvatura extrínseca en función del parámetro métrico natural $s$:
$$\kappa(s) = \frac{1}{\sqrt{2as}} + \mathcal{O}\left(s^{-3/2}\right) \quad \text{cuando } s \to \infty.$$

## 1.4 Estructura Espectral del Laplaciano Intrínsico Restringido

Consideremos el espacio de Hilbert $L^2([0, U], \sqrt{g_u} du)$ equipado con el producto interno ponderado por el elemento de volumen a lo largo de la curva central, donde $g_u = a^2(1+u^2)$. El operador de Laplace-Beltrami intrínseco restringido $\Delta_\gamma$ se define como:
$$\Delta_\gamma = -\frac{1}{\sqrt{g_u}} \frac{d}{du} \left( \frac{1}{\sqrt{g_u}} \frac{d}{du} \right),$$
sujeto a condiciones de contorno homogénes de Dirichlet en los extremos: $\psi(0) = \psi(U) = 0$.

Mediante el difeomorfismo métrico $s: [0, U] \to [0, S(U)]$, construimos el operador de transformación unitaria $U: L^2([0, U], \sqrt{g_u} du) \to L^2([0, S(U)], ds)$ definido por $(U\psi)(s) = \psi(u(s))$. Bajo esta equivalencia unitaria, el operador $\Delta_\gamma$ se transforma en el operador Canónico de Sturm-Liouville:
$$\tilde{\Delta} = U \Delta_\gamma U^* = -\frac{d^2}{ds^2}.$$

Dado que $[0, S(U)]$ es un intervalo compacto de la recta real, el operador de Green $(-\frac{d^2}{ds^2})^{-1}$ es compacto, simétrico y acotado. Por el Teorema Espectral para operadores compactos autoadjuntos, el espectro de $\Delta_\gamma$ es puramente puntual, discreto y no degenerado:
$$\sigma(\Delta_\gamma) = \left\{ \lambda_n = \left(\frac{n\pi}{S(U)}\right)^2 \right\}_{n=1}^\infty,$$
donde la longitud total de arco $S(U)$ viene expresada por:
$$S(U) = \frac{a}{2}\left(U\sqrt{1+U^2} + \operatorname{arcsinh}(U)\right).$$

Las autofunciones ortonormales correspondientes en la representación del parámetro de arco toman la forma exacta:
$$\psi_n(s) = \sqrt{\frac{2}{S(U)}}\sin\left(\frac{n\pi s}{S(U)}\right),$$
lo que establece de forma rigurosa la autoadjunticidad y la naturaleza discreta del espectro de frecuencias sobre la subvariedad de ovillo. ◼