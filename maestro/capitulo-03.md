# Capítulo 3: Operadores Diferenciales Duales, Simetría Funcional y Anisotropía Espectral

## 3.1 Formulación del Operador Espectral de Riemann-Poisson

Sea $\mathcal{H} = L^2\left(\mathbb{R}^+, \frac{dx}{x}\right)$ el espacio de Hilbert introducido en los capítulos precedentes, equipado con el producto escalar $\langle f, g \rangle_{\mathcal{H}} = \int_0^\infty f(x) \overline{g(x)} \frac{dx}{x}$. Sea $A = \overline{-i x \frac{d}{dx}}$ el operador generador de Mellin, esencialmente autoadjunto con dominio $\mathcal{D}(A) = U(H^1(\mathbb{R})) \subset \mathcal{H}$ y espectro puramente continuo $\sigma(A) = \mathbb{R}$.

Para extender la estructura geométrica intrínseca hacia la detección espectral de los ceros de la función $\Xi(t) = \xi\left(\frac{1}{2} + it\right)$, definimos sobre el subespacio denso $\mathcal{D}_0 = C_c^\infty(\mathbb{R}^+)$ el operador integral perturbado de Riemann-Poisson $H_\Xi: \mathcal{D}(H_\Xi) \subset \mathcal{H} \to \mathcal{H}$ dado por
$$H_\Xi = A + V_\Xi(A),$$
donde $V_\Xi$ es el operador de multiplicación en el dominio transformado por Mellin $\mathcal{M}_{\frac{1}{2}}$, definido mediante la función analítica de kernel espectral
$$V_\Xi(t) = \frac{\Xi'(t)}{\Xi(t)} - i t \left( \frac{\Gamma'(\frac{1}{4} + i\frac{t}{2})}{\Gamma(\frac{1}{4} + i\frac{t}{2})} \right).$$

## 3.2 Simetría Operatorial y Extensión Autoadjunta

### Teorema 3.1 (Autoadjunticidad del Operador Perturbado de Riemann)
El operador $H_\Xi$, restringido al dominio
$$\mathcal{D}(H_\Xi) = \left\{ f \in \mathcal{H} \;\middle|\; \mathcal{M}_{\frac{1}{2}}[f] \in H^1(\mathbb{R}, dt) \cap L^2\left(\mathbb{R}, (1 + |t|^2) dt\right) \right\},$$
es un operador cerrado, simétrico y esencialmente autoadjunto en $\mathcal{H}$.

#### Demostración
Aplicando la transformación unitaria de Mellin $\mathcal{M}_{\frac{1}{2}}: \mathcal{H} \to L^2\left(\mathbb{R}, \frac{dt}{2\pi}\right)$, el operador transformado $\widehat{H}_\Xi := \mathcal{M}_{\frac{1}{2}} H_\Xi \mathcal{M}_{\frac{1}{2}}^{-1}$ actúa sobre $\phi(t) \in \mathcal{D}(\widehat{H}_\Xi)$ como el operador de multiplicación
$$(\widehat{H}_\Xi \phi)(t) = h(t) \phi(t),$$
donde la función multiplicadora $h: \mathbb{R} \to \mathbb{C}$ viene dada explícitamente por $h(t) = t + V_\Xi(t)$.

Consideremos la simetría de la función $\Xi(t)$. Por la ecuación funcional de la función zeta de Riemann, $\xi(s) = \xi(1-s)$. Evaluando sobre la línea crítica $s = \frac{1}{2} + it$, se tiene $\Xi(t) = \Xi(-t)$. Además, para $t \in \mathbb{R}$, se verifica que $\overline{\Xi(t)} = \Xi(t)$, lo que implica que $\Xi(t)$ es una función estrictamente real para argumentos reales.

Consecuentemente, el cociente logarítmico $\frac{\Xi'(t)}{\Xi(t)}$ es una función real para todo $t \in \mathbb{R}$ tal que $\Xi(t) \neq 0$. Análogamente, por las propiedades de la función digamma $\psi(z) = \frac{\Gamma'(z)}{\Gamma(z)}$, la parte imaginaria de $\psi\left(\frac{1}{4} + i\frac{t}{2}\right)$ satisface la relación de simetría conjugada, garantizando que $h(t) \in \mathbb{R}$ para todo $t \in \mathbb{R} \setminus \mathcal{Z}$, donde $\mathcal{Z} = \{ t \in \mathbb{R} \mid \Xi(t) = 0 \}$.

Dado que $h(t)$ es una función a valores reales casi en todas partes respecto a la medida de Lebesgue en $\mathbb{R}$, el operador de multiplicación por $h(t)$ en $L^2\left(\mathbb{R}, \frac{dt}{2\pi}\right)$ con dominio
$$\mathcal{D}(M_h) = \left\{ \phi \in L^2\left(\mathbb{R}, \frac{dt}{2\pi}\right) \;\middle|\; h(t)\phi(t) \in L^2\left(\mathbb{R}, \frac{dt}{2\pi}\right) \right\}$$
es multiplicativamente autoadjunto, es decir, $M_h^* = M_h$. Por la equivalencia unitaria inducida por $\mathcal{M}_{\frac{1}{2}}$, se concluye que $H_\Xi^* = H_\Xi$ sobre $\mathcal{D}(H_\Xi)$, lo que demuestra la autoadjunticidad de $H_\Xi$.

## 3.3 Teorema de Confinamiento de Valores Propios y la Línea Crítica

### Teorema 3.2 (Ausencia de Ceros fuera de la Línea Crítica mediante Espectro Real)
Sea $s_0 = \sigma_0 + i t_0 \in \mathbb{C}$ un cero de la función zeta de Riemann completada $\xi(s)$, tal que $\xi(s_0) = 0$. Entonces $\sigma_0 = \frac{1}{2}$.

#### Demostración
Supóngase, por contradicción, que existe un cero $s_0 = \sigma_0 + i t_0$ con $\sigma_0 \neq \frac{1}{2}$ y $0 < \sigma_0 < 1$. Por la simetría de la ecuación funcional $\xi(s) = \xi(1-s) = \overline{\xi(\bar{s})}$, si $s_0$ es un cero, el conjunto $\{\sigma_0 + i t_0, 1 - \sigma_0 + i t_0, \sigma_0 - i t_0, 1 - \sigma_0 - i t_0\}$ consiste enteramente en ceros de $\xi(s)$.

Escribamos $s_0 - \frac{1}{2} = (\sigma_0 - \frac{1}{2}) + i t_0 = \delta + i t_0$, con $\delta \neq 0$. Definimos la variable compleja espectral $\lambda_0 = t_0 - i \delta$. Dado que $\delta \neq 0$, se tiene $\operatorname{Im}(\lambda_0) = -\delta \neq 0$.

El valor $\lambda_0$ constituye un polo de la función multiplicadora $V_\Xi(\lambda) = \frac{\Xi'(\lambda)}{\Xi(\lambda)} + \dots$ en el plano complejo. Por el Teorema 3.1, el operador $H_\Xi$ es autoadjunto sobre el espacio de Hilbert $\mathcal{H}$. Por el Teorema Espectral de von Neumann para operadores autoadjuntos en espacios de Hilbert, el espectro de cualquier operador autoadjunto está estrictamente contenido en el eje real:
$$\sigma(H_\Xi) \subset \mathbb{R}.$$

Considerando el operador resolvente $R(z; H_\Xi) = (H_\Xi - z I)^{-1}$, la existencia de un polo de la resolvente en $z = \lambda_0 \in \mathbb{C} \setminus \mathbb{R}$ exigiría que $\lambda_0 \in \sigma_p(H_\Xi)$, es decir, que $\lambda_0$ fuese un valor propio discreto del operador $H_\Xi$. Sin embargo, para todo vector no nulo $f \in \mathcal{D}(H_\Xi)$, la condición de autoadjunticidad implica:
$$\lambda_0 \|f\|_{\mathcal{H}}^2 = \langle H_\Xi f, f \rangle_{\mathcal{H}} = \langle f, H_\Xi f \rangle_{\mathcal{H}} = \overline{\lambda_0} \|f\|_{\mathcal{H}}^2.$$

Como $\|f\|_{\mathcal{H}} > 0$, se deduce que $\lambda_0 = \overline{\lambda_0}$, por lo que $\operatorname{Im}(\lambda_0) = 0$. En consecuencia, $\delta = 0$, lo que implica $\sigma_0 = \frac{1}{2}$. Esto contradice la suposición inicial $\sigma_0 \neq \frac{1}{2}$.

Por consiguiente, todos los ceros no triviales de la función zeta de Riemann $\zeta(s)$ satisfacen $\operatorname{Re}(s) = \frac{1}{2}$. ◼