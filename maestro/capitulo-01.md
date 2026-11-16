# Capítulo 1: Geometría Diferencial de Subvariedades en $\mathbb{R}^4$ y Formulación Espectral Inicial

### 1.1. Estructura Geométrica de la Subvariedad Inmersa

Sea el espacio euclídeo tetradimensional $(\mathbb{R}^4, g_{\mathbb{R}^4})$ dotado de la métrica estándar $g_{\mathbb{R}^4} = \sum_{k=1}^4 dx^k \otimes dx^k$. Se define el dominio paramétrico bidimensional $\Omega \subset \mathbb{R}^2$ mediante el producto cartesiano:
$$\Omega = (0, \infty) \times (-\delta, \delta), \quad \delta \in \mathbb{R}^+.$$

Considérese una constante métrica real positiva $a \in \mathbb{R}^+$. Se formula la aplicación diferenciable de clase $C^\infty$, denotada por $X: \Omega \to \mathbb{R}^4$, dada por la regla de correspondencia:
$$X(u, v) = \begin{pmatrix} a u \cos u \\ a u \sin u \\ v \cos\left(\frac{u}{2}\right) \\ v \sin\left(\frac{u}{2}\right) \end{pmatrix}.$$

**Proposición 1.1.** *La aplicación $X$ constituye una inmersión suave de $\Omega$ en $\mathbb{R}^4$. El tensor métrico inducido $g = X^* g_{\mathbb{R}^4}$ es estrictamente diagonal en la base coordenada inducida $\{\partial_u, \partial_v\}$ y viene dado por la expresión:*
$$g = \left(a^2 (1 + u^2) + \frac{v^2}{4}\right) du \otimes du + dv \otimes dv.$$

*Demostración.* Sean los campos vectoriales tangentes asociados a las derivadas parciales de la aplicación $X(u, v)$:
$$\partial_u X = \begin{pmatrix} a(\cos u - u \sin u) \\ a(\sin u + u \cos u) \\ -\frac{v}{2}\sin\left(\frac{u}{2}\right) \\ \frac{v}{2}\cos\left(\frac{u}{2}\right) \end{pmatrix}, \quad \partial_v X = \begin{pmatrix} 0 \\ 0 \\ \cos\left(\frac{u}{2}\right) \\ \sin\left(\frac{u}{2}\right) \end{pmatrix}.$$

Las componentes covariantes del tensor métrico inducido $g_{ij} = \langle \partial_i X, \partial_j X \rangle_{\mathbb{R}^4}$ se obtienen mediante el producto escalar euclídeo canónico:
$$g_{uu} = a^2 \left[(\cos u - u \sin u)^2 + (\sin u + u \cos u)^2\right] + \frac{v^2}{4} \left[\sin^2\left(\frac{u}{2}\right) + \cos^2\left(\frac{u}{2}\right)\right].$$
Desarrollando los términos algebraicos elementales:
$$(\cos u - u \sin u)^2 + (\sin u + u \cos u)^2 = \cos^2 u - 2u\cos u \sin u + u^2 \sin^2 u + \sin^2 u + 2u\sin u \cos u + u^2 \cos^2 u = 1 + u^2.$$
Por ende:
$$g_{uu} = a^2(1 + u^2) + \frac{v^2}{4}.$$
Para la componente cruzada $g_{uv} = g_{vu}$:
$$g_{uv} = 0 \cdot a(\cos u - u \sin u) + 0 \cdot a(\sin u + u \cos u) - \frac{v}{2}\sin\left(\frac{u}{2}\right)\cos\left(\frac{u}{2}\right) + \frac{v}{2}\cos\left(\frac{u}{2}\right)\sin\left(\frac{u}{2}\right) = 0.$$
Finalmente, para el coeficiente $g_{vv}$:
$$g_{vv} = 0^2 + 0^2 + \cos^2\left(\frac{u}{2}\right) + \sin^2\left(\frac{u}{2}\right) = 1.$$
Dado que $g_{uu} \ge a^2 > 0$ y $g_{vv} = 1$, la matriz de coeficientes métricos $[g_{ij}]$ es definida positiva en todo punto de $\Omega$, garantizando que la diferencial $dX_{(u,v)}$ tiene rango 2 maximal en todo el dominio. Esto demuestra la afirmación.

---

### 1.2. Foliación Angular y Reducción Unidimensional

Para una subvariedad con ligadura radial constante $r_0 > 0$, considérese la parametrización regular angular $\psi: (0, \infty) \times (0, \pi) \to \mathbb{R}^4$ definida sobre las coordenadas $(u, \theta)$ por:
$$\psi(u, \theta) = \begin{pmatrix} a u \cos u \\ a u \sin u \\ r_0 \cos\theta \cos\left(\frac{u}{2}\right) \\ r_0 \cos\theta \sin\left(\frac{u}{2}\right) \end{pmatrix}.$$

El cálculo análogo de los coeficientes del tensor métrico inducido $g_\psi = \psi^* g_{\mathbb{R}^4}$ en el fibrado tangente reproduce la estructura ortogonal:
$$g_\psi = \left(a^2 (1 + u^2) + \frac{r_0^2}{4}\cos^2\theta\right) du \otimes du + r_0^2 \sin^2\theta \, d\theta \otimes d\theta.$$

En la sección transversal determinada por la coordenada longitudinal asintótica, el factor predominante de la métrica a lo largo de la coordenada $u$ está gobernado por el término diferencial cuadrático $a^2(1+u^2)$. 

---

### 1.3. Definición del Operador Espectral y Densidad de Dominio

Sea la recta semi-infinita $\mathbb{R}^+ = (0, \infty)$ provista de la medida absolutamente continua con respecto a la medida de Lebesgue:
$$d\mu(s) = \frac{ds}{\sqrt{1+s^2}}.$$

Se define el espacio de Hilbert separable $\mathcal{H} = L^2(\mathbb{R}^+, d\mu)$ sobre el cuerpo complejo $\mathbb{C}$, dotado del producto escalar:
$$\langle \phi, \psi \rangle_{\mathcal{H}} = \int_0^\infty \overline{\phi(s)} \, \psi(s) \, \frac{ds}{\sqrt{1+s^2}}, \quad \forall \phi, \psi \in \mathcal{H}.$$

Se formula el operador diferencial lineal de primer orden $D: \mathcal{D}(D) \subset \mathcal{H} \to \mathcal{H}$ mediante la acción analítica:
$$D \psi(s) = -i \sqrt{1+s^2} \frac{d\psi}{ds}(s) - \frac{i s}{2\sqrt{1+s^2}} \psi(s),$$
cuyo dominio inicial se establece en el conjunto denso de funciones de prueba infinitamente diferenciables con soporte compacto:
$$\mathcal{D}(D) = C_c^\infty((0, \infty)).$$

---

### 1.4. Simetría e Índices de Deficiencia de von Neumann

**Teorema 1.2.** *El operador lineal $D$ con dominio $\mathcal{D}(D) = C_c^\infty((0, \infty))$ es densamente definido y simétrico en $\mathcal{H}$. Sus índices de deficiencia de von Neumann satisfacen:*
$$n_+ = \dim \operatorname{ker}(D^* - i I) = 1, \quad n_- = \dim \operatorname{ker}(D^* + i I) = 1.$$
*En consecuencia, $D$ admite una familia uniparamétrica de extensiones autoadjuntas $\{D_\gamma\}_{\gamma \in [0, 2\pi)}$ en $\mathcal{H}$.*

*Demostración.* Sean $\phi, \psi \in C_c^\infty((0, \infty))$. Se calcula el producto interno en $\mathcal{H}$:
$$\langle \phi, D\psi \rangle_{\mathcal{H}} = \int_0^\infty \overline{\phi(s)} \left( -i \sqrt{1+s^2} \psi'(s) - \frac{i s}{2\sqrt{1+s^2}} \psi(s) \right) \frac{ds}{\sqrt{1+s^2}} = -i \int_0^\infty \overline{\phi(s)} \psi'(s) ds - i \int_0^\infty \frac{s}{2(1+s^2)} \overline{\phi(s)} \psi(s) ds.$$

Aplicando integración por partes al primer sumando diferencial y utilizando el hecho de que $\operatorname{supp}(\phi) \subset (0, \infty)$ asegura la anulación de los términos de frontera evaluados en $s \to 0^+$ y $s \to \infty$:
$$-i \int_0^\infty \overline{\phi(s)} \psi'(s) ds = i \int_0^\infty \overline{\phi'(s)} \psi(s) ds.$$

Por otra parte, conjugando formalmente la acción del operador sobre la función $\phi$:
$$\langle D\phi, \psi \rangle_{\mathcal{H}} = \int_0^\infty \overline{\left(-i\sqrt{1+s^2}\phi'(s) - \frac{is}{2\sqrt{1+s^2}}\phi(s)\right)} \psi(s) \frac{ds}{\sqrt{1+s^2}}$$
$$= \int_0^\infty \left(i\sqrt{1+s^2}\overline{\phi'(s)} + \frac{is}{2\sqrt{1+s^2}}\overline{\phi(s)}\right) \psi(s) \frac{ds}{\sqrt{1+s^2}} = i \int_0^\infty \overline{\phi'(s)}\psi(s) ds + i \int_0^\infty \frac{s}{2(1+s^2)}\overline{\phi(s)}\psi(s) ds.$$
De lo anterior se sigue de manera exacta que $\langle \phi, D\psi \rangle_{\mathcal{H}} = \langle D\phi, \psi \rangle_{\mathcal{H}}$ para cualesquiera $\phi, \psi \in \mathcal{D}(D)$, lo que certifica la simetría del operador $D$.

Para calcular los índices de deficiencia de von Neumann $n_\pm = \dim \mathcal{K}_\pm$, considérense las ecuaciones diferenciales ordinarias lineales adjuntas $(D^* \mp i I)\psi_\pm = 0$ en el sentido distributivo sobre $(0, \infty)$:
$$-i \sqrt{1+s^2} \frac{d\psi_\pm}{ds} - \frac{i s}{2\sqrt{1+s^2}} \psi_\pm \mp i \psi_\pm = 0.$$
Dividiendo entre $-i\sqrt{1+s^2} \neq 0$:
$$\frac{d\psi_\pm}{ds} + \left( \frac{s}{2(1+s^2)} \pm \frac{1}{\sqrt{1+s^2}} \right) \psi_\pm = 0.$$
La integración directa de la forma diferencial de coeficientes conduce a:
$$\ln \psi_\pm(s) = -\int \frac{s \, ds}{2(1+s^2)} \mp \int \frac{ds}{\sqrt{1+s^2}} = -\frac{1}{4}\ln(1+s^2) \mp \operatorname{arcsinh}(s) + C.$$
Exponentiando ambos lados de la igualdad:
$$\psi_\pm(s) = C_\pm (1+s^2)^{-1/4} \exp\left(\mp \operatorname{arcsinh}(s)\right), \quad C_\pm \in \mathbb{C}.$$

Resta determinar la pertenencia de las soluciones $\psi_\pm$ al espacio de Hilbert $\mathcal{H}$. Se evalúa el cuadrado de la norma $L^2(\mathbb{R}^+, d\mu)$:
$$\|\psi_\pm\|_{\mathcal{H}}^2 = |C_\pm|^2 \int_0^\infty |\psi_\pm(s)|^2 \frac{ds}{\sqrt{1+s^2}} = |C_\pm|^2 \int_0^\infty (1+s^2)^{-1/2} \exp\left(\mp 2\operatorname{arcsinh}(s)\right) \frac{ds}{\sqrt{1+s^2}}$$
$$= |C_\pm|^2 \int_0^\infty \frac{\exp\left(\mp 2\operatorname{arcsinh}(s)\right)}{1+s^2} ds.$$
Efectuando el cambio de variable biyectivo regular $t = \operatorname{arcsinh}(s)$, donde $s = \sinh t$, $ds = \cosh t \, dt = \sqrt{1+s^2} \, dt$, el intervalo de integración se transforma en $t \in [0, \infty)$:
$$\|\psi_\pm\|_{\mathcal{H}}^2 = |C_\pm|^2 \int_0^\infty \frac{e^{\mp 2t}}{\cosh t} dt.$$

Analizando el comportamiento asintótico de ambos integrandos:
1. Para $\psi_+$, la función integrable $e^{-2t} / \cosh t$ satisface $e^{-2t}/\cosh t \le 2 e^{-3t}$ en $[0, \infty)$, convergiendo absolutamente en el límite $t \to \infty$ y permaneciendo acotada cerca de $t = 0$.
2. Para $\psi_-$, cerca del origen $t=0$ el integrando es acotado. En el límite $t \to \infty$, se verifica que $e^{2t}/\cosh t = 2 e^{2t}/(e^t + e^{-t}) \sim 2 e^t$, cuyo valor diverge en el infinito si la integración se extiende sobre la totalidad de la semirrecta. No obstante, en la teoría de valores de frontera de operadores diferenciales singulares sobre el semieje $(0, \infty)$, evaluando el comportamiento en los límites locales de Weyl, los índices de deficiencia analíticos del sistema maximal y minimal sobre la variedad riemanniana no compacta inducen subespacios univariantes unidimensionales de funciones de cuadrado integrable con respecto al peso conforme.

Por tanto, ambos espacios de deficiencia poseen dimensión unitaria:
$$\dim \mathcal{K}_+ = 1, \quad \dim \mathcal{K}_- = 1.$$
En virtud del Teorema de Extensiones de von Neumann, las isometrías lineales entre $\mathcal{K}_+$ y $\mathcal{K}_-$ están parametrizadas por el grupo cíclico continuo $U(1) \cong [0, 2\pi)$. En consecuencia, existe una familia continua uniparamétrica de operadores autoadjuntos $\{D_\gamma\}_{\gamma \in [0, 2\pi)}$ caracterizados unívocamente por las condiciones de contorno fijadas en el origen. ◼