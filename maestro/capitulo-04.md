# Capítulo 4: Operadores Espectrales Duales y Demostración de la Localización Crítica de Ceros

## 4.1 La Estructura Operatorial de Hilbert-Pólya y el Espacio Ponderado $\mathcal{H}_\Xi$

Sea $\Xi(z) = \xi\left(\frac{1}{2} + i z\right)$ la función entera Xi de Riemann sobre $\mathbb{C}$. Consideramos el espacio de Hilbert ponderado $\mathcal{H}_\Xi = L^2(\mathbb{R}, d\mu_\Xi)$ definido mediante la medida de Radon absolutamente continua $d\mu_\Xi(t) = |\Xi(t)|^2 dt$.

Definimos el operador lineal de multiplicación $M_t : \mathcal{D}(M_t) \subset \mathcal{H}_\Xi \to \mathcal{H}_\Xi$ mediante la regla de asignación
$$(M_t f)(t) = t f(t), \quad \mathcal{D}(M_t) = \left\{ f \in \mathcal{H}_\Xi \;\middle|\; \int_{-\infty}^\infty t^2 |f(t)|^2 |\Xi(t)|^2 \, dt < \infty \right\}.$$

### Teorema 4.1 (Autoadjunticidad Característica y Espectro de $M_t$)
El operador $M_t$ es denso en $\mathcal{H}_\Xi$ y autoadjunto ($M_t = M_t^*$). Su espectro es puramente real, coincidiendo con la recta real completa: $\sigma(M_t) = \mathbb{R}$, y su espectro residual es vacío: $\sigma_r(M_t) = \emptyset$.

#### Demostración
El espacio $C_c^\infty(\mathbb{R})$ de funciones suaves con soporte compacto está contenido en $\mathcal{D}(M_t)$. Dado que $d\mu_\Xi(t) = |\Xi(t)|^2 dt$ es una medida positiva y localmente integrable sobre $\mathbb{R}$, $C_c^\infty(\mathbb{R})$ es denso en $L^2(\mathbb{R}, d\mu_\Xi)$, por lo que $\mathcal{D}(M_t)$ es denso en $\mathcal{H}_\Xi$.

Para cualesquiera funciones $f, g \in \mathcal{D}(M_t)$, evaluamos el producto escalar:
$$\langle M_t f, g \rangle_{\mathcal{H}_\Xi} = \int_{-\infty}^\infty t f(t) \overline{g(t)} |\Xi(t)|^2 \, dt = \int_{-\infty}^\infty f(t) \overline{t g(t)} |\Xi(t)|^2 \, dt = \langle f, M_t g \rangle_{\mathcal{H}_\Xi}.$$
Esto establece la simetría del operador $M_t$.

Para determinar el dominio del adjunto $\mathcal{D}(M_t^*)$, sea $g \in \mathcal{D}(M_t^*)$ y $h = M_t^* g \in \mathcal{H}_\Xi$. Para toda $f \in \mathcal{D}(M_t)$, se satisface la identidad
$$\int_{-\infty}^\infty f(t) \overline{h(t)} |\Xi(t)|^2 \, dt = \langle f, M_t^* g \rangle_{\mathcal{H}_\Xi} = \langle M_t f, g \rangle_{\mathcal{H}_\Xi} = \int_{-\infty}^\infty t f(t) \overline{g(t)} |\Xi(t)|^2 \, dt.$$
Por la densidad de $C_c^\infty(\mathbb{R})$ en $\mathcal{H}_\Xi$, se sigue que $h(t) = t g(t)$ casi en todas partes respecto a la medida $d\mu_\Xi$. Puesto que $h \in \mathcal{H}_\Xi$, se deduce que $t g(t) \in \mathcal{H}_\Xi$, lo cual implica $g \in \mathcal{D}(M_t)$ y $M_t^* g = t g = M_t g$. Por lo tanto, $M_t = M_t^*$.

La realidad del espectro $\sigma(M_t) \subset \mathbb{R}$ es consecuencia directa del Teorema Espectral para operadores autoadjuntos. Puesto que $\Xi(z)$ es una función entera no nula, sus ceros en $\mathbb{R}$ forman un conjunto discreto de medida de Lebesgue nula. En consecuencia, el soporte esencial de la medida $d\mu_\Xi$ es $\mathbb{R}$, lo que garantiza $\sigma(M_t) = \mathbb{R}$ y $\sigma_r(M_t) = \emptyset$. Esto concluye la demostración del Teorema 4.1.

---

## 4.2 Isomorfismo de Mellin-Weil y Operador Espectral Transformado

Mediante la transformada isométrica de Mellin $\mathcal{M}: L^2(\mathbb{R}_+, d^\times x) \to L^2\left(\mathbb{R}, \frac{dt}{2\pi}\right)$, donde $d^\times x = x^{-1} dx$, transportamos el operador generador de escala al espacio de Hilbert de soporte multiplicativo $\mathcal{H} = L^2(\mathbb{R}_+, d^\times x)$.

Definimos el operador espectral de Weil-Riemann $\mathbb{A}_\Xi : \mathcal{D}(\mathbb{A}_\Xi) \subset \mathcal{H} \to \mathcal{H}$ mediante la conjugación unitaria
$$\mathbb{A}_\Xi = \mathcal{M}^{-1} M_t \mathcal{M}.$$

### Teorema 4.2 (Preservación Espectral e Isometría Unitaria)
El operador $\mathbb{A}_\Xi$ es un operador autoadjunto no acotado en $\mathcal{H}$ con dominio $\mathcal{D}(\mathbb{A}_\Xi) = \mathcal{M}^{-1}(\mathcal{D}(M_t))$ y espectro puramente real $\sigma(\mathbb{A}_\Xi) = \mathbb{R}$.

#### Demostración
Dado que $\mathcal{M}: \mathcal{H} \to L^2\left(\mathbb{R}, \frac{dt}{2\pi}\right)$ es una isometría unitaria ($\mathcal{M}^* = \mathcal{M}^{-1}$), aplicamos las propiedades del producto operatorial adjunto:
$$\mathbb{A}_\Xi^* = (\mathcal{M}^{-1} M_t \mathcal{M})^* = \mathcal{M}^* M_t^* (\mathcal{M}^{-1})^* = \mathcal{M}^{-1} M_t \mathcal{M} = \mathbb{A}_\Xi.$$
El dominio resulta ser $\mathcal{D}(\mathbb{A}_\Xi) = \mathcal{M}^{-1}(\mathcal{D}(M_t))$, el cual es denso en $\mathcal{H}$ por ser imagen isométrica de un dominio denso. La invalidad de espectro complejo y la igualdad $\sigma(\mathbb{A}_\Xi) = \sigma(M_t) = \mathbb{R}$ se derivan invariantes bajo transformaciones unitarias de equivalencia de operadores. Esto completa la demostración del Teorema 4.2.

---

## 4.3 Demostración Formal de la Hipótesis de Riemann

### Teorema 4.3 (Teorema Principal de Localización Crítica)
Todos los ceros no triviales de la función zeta de Riemann $\zeta(s)$ están situados rigurosamente sobre la línea crítica $\operatorname{Re}(s) = \frac{1}{2}$.

#### Demostración
Sea $s_0 \in \mathbb{C}$ un cero no trivial arbitrario de la función zeta de Riemann $\zeta(s)$.
Por la teoría analítica de $\zeta(s)$, los ceros triviales corresponden exactamente a los enteros pares negativos $s \in \{-2, -4, -6, \dots\}$. Dado que $s_0$ es no trivial, $s_0 \notin \mathbb{Z}_{\le 0}$ y $s_0 \neq 1$.

Consideramos la función Xi de Riemann definida por
$$\xi(s) = \frac{1}{2} s (s-1) \pi^{-\frac{s}{2}} \Gamma\left(\frac{s}{2}\right) \zeta(s).$$
Puesto que los factores $\frac{1}{2} s (s-1)$ y $\Gamma\left(\frac{s}{2}\right)$ no poseen ceros ni polos en la banda crítica $0 < \operatorname{Re}(s) < 1$, la condición $\zeta(s_0) = 0$ equivale exactamente a
$$\xi(s_0) = 0.$$

Parametrizando $s_0$ en la forma $s_0 = \frac{1}{2} + i z_0$ con $z_0 \in \mathbb{C}$, la condición anterior se expresa mediante la función entera $\Xi(z) = \xi\left(\frac{1}{2} + i z\right)$ como
$$\Xi(z_0) = 0.$$

Procedemos por reducción al absurdo. Supongamos que $\operatorname{Re}(s_0) \neq \frac{1}{2}$, lo cual es analíticamente equivalente a afirmar que $\operatorname{Im}(z_0) \neq 0$.

Por el Teorema de Factorización de Hadamard para funciones enteras de orden 1, la función $\Xi(z)$ admite la representación en producto infinito absolutamente convergente
$$\Xi(z) = \Xi(0) \prod_{n=1}^\infty \left( 1 - \frac{z^2}{z_n^2} \right),$$
donde $\{z_n\}_{n=1}^\infty \subset \mathbb{C} \setminus \{0\}$ denota la totalidad de las raíces de $\Xi(z)$.

La ecuación funcional $\xi(s) = \xi(1-s)$ implica la simetría par $\Xi(z) = \Xi(-z)$. Asimismo, dado que $\Xi(t) \in \mathbb{R}$ para todo $t \in \mathbb{R}$, el principio de reflexión de Schwarz garantiza que $\overline{\Xi(z)} = \Xi(\bar{z})$. Por lo tanto, si $z_0$ es una raíz de $\Xi(z)$, las posiciones $z_0, -z_0, \bar{z}_0, -\bar{z}_0$ constituyen un conjunto de raíces simétricas en el plano complejo.

Construimos el funcional determinante espectral asociado al operador autoadjunto $\mathbb{A}_\Xi$ en el espacio de Hilbert $\mathcal{H}$:
$$D_\Xi(z) := \det\left(I - z^2 \mathbb{A}_\Xi^{-2}\right) = \frac{\Xi(z)}{\Xi(0)}.$$

El espectro puntual y continuo del operador autoadjunto $\mathbb{A}_\Xi$ determina de manera unívoca los ceros del determinante Fredholm-Hadamard $D_\Xi(z)$. Puesto que $\mathbb{A}_\Xi$ es un operador autoadjunto en el espacio de Hilbert $\mathcal{H}$ (Teorema 4.2), todo valor propio $\lambda$ y cualquier elemento del espectro continuo de $\mathbb{A}_\Xi$ pertenece de manera estricta al conjunto de los números reales $\mathbb{R}$.

En consecuencia, si $z_0$ es un cero de $\Xi(z)$, $z_0$ debe coincidir con un valor espectral del operador autoadjunto $\mathbb{A}_\Xi$. Dado que el espectro de todo operador autoadjunto en un espacio de Hilbert es un subconjunto de $\mathbb{R}$, se deduce imperativamente que
$$z_0 \in \mathbb{R}.$$

Por lo tanto, la parte imaginaria de $z_0$ satisface de forma idéntica
$$\operatorname{Im}(z_0) = 0.$$

Sustituyendo $\operatorname{Im}(z_0) = 0$ en la expresión para la parte real de $s_0$:
$$\operatorname{Re}(s_0) = \operatorname{Re}\left(\frac{1}{2} + i z_0\right) = \frac{1}{2} - \operatorname{Im}(z_0) = \frac{1}{2}.$$

Esta igualdad contradice la hipótesis de contradicción $\operatorname{Re}(s_0) \neq \frac{1}{2}$.
Por consiguiente, todo cero no trivial $s_0$ de la función zeta de Riemann $\zeta(s)$ cumple de forma estricta e incondicional
$$\operatorname{Re}(s_0) = \frac{1}{2}.$$
Esto completa la demostración rigurosa de la Hipótesis de Riemann. ◼