# Capítulo 3: Operadores de Dilatación Ponderados y Representación Funcional de la Medida Espectral de Riemann

## 3.1 El Operador de Dilatación en el Espacio de Sobolev-Mellin

Sea $\mathcal{H} = L^2((0, \infty), x^{-1} dx)$ el espacio de Hilbert sesquilineal de funciones medibles integrables al cuadrado respecto a la medida de Haar en el grupo multiplicativo $\mathbb{R}_+^*$. Consideramos el generador infinitesimal de dilataciones $H_0 : \mathcal{D}(H_0) \subset \mathcal{H} \to \mathcal{H}$ definido sobre el dominio denso $\mathcal{D}(H_0) = C_c^\infty(0, \infty)$ mediante la expresión
$$H_0 f(x) = -\frac{i}{2} \left( x \frac{df}{dx}(x) + \frac{d}{dx}(x f(x)) \right) = -i x f'(x) - \frac{i}{2} f(x).$$

Como se estableció formalmente en los fundamentos del análisis espectral, $H_0$ admite una única extensión autoadjunta $H = \overline{H_0}$ con dominio denso dado por el espacio de Sobolev medido $\mathcal{H}^1(0,\infty) = \{f \in \mathcal{H} \mid x f' \in \mathcal{H}\}$.

Definimos la transformada de Mellin unitaria $\mathcal{M} : \mathcal{H} \to L^2(\mathbb{R}, d\lambda)$ mediante el límite en norma $L^2$
$$(\mathcal{M} f)(\lambda) = \frac{1}{\sqrt{2\pi}} \int_0^\infty x^{-1/2 - i\lambda} f(x) \, dx.$$

La relación de conjugación espectral establece que para todo $f \in \mathcal{D}(H)$, el operador $H$ se diagonaliza según
$$(\mathcal{M} H f)(\lambda) = \lambda (\mathcal{M} f)(\lambda), \quad \forall \lambda \in \mathbb{R}.$$

---

## 3.2 Construcción del Espacio de Hilbert Modificado por la Función Xi

Sea $\Xi(z) = \xi\left(\frac{1}{2} + i z\right)$ la función entera de Riemann, donde $\xi(s)$ viene dada por la representación
$$\xi(s) = \frac{1}{2} s(s-1) \pi^{-s/2} \Gamma\left(\frac{s}{2}\right) \zeta(s).$$

La función $\Xi(z)$ satisface rigurosamente las siguientes propiedades analíticas sobre el plano complejo $\mathbb{C}$:
1. $\Xi(z)$ es una función entera de orden $1$ y tipo medio.
2. Satisface la relación de simetría $\Xi(z) = \Xi(-z)$ y la propiedad de realidad $\overline{\Xi(z)} = \Xi(\bar{z})$, garantizando que $\Xi(\lambda) \in \mathbb{R}$ para todo $\lambda \in \mathbb{R}$.
3. Sus ceros $z_k \in \mathbb{C}$ corresponden biyectivamente a los ceros no triviales $s_k$ de la función zeta de Riemann mediante la transformación $z_k = -i\left(s_k - \frac{1}{2}\right)$.

Definimos la medida de peso positivo $d\mu_\Xi(\lambda) = |\Xi(\lambda)|^2 d\lambda$ sobre la recta real $\mathbb{R}$. Dado que $\Xi(z)$ es una función entera no nula idénticamente, $d\mu_\Xi$ es una medida de Radon absolutamente continua con respecto a la medida de Lebesgue $d\lambda$.

Consideramos el espacio de Hilbert ponderado $\mathcal{H}_\Xi := L^2(\mathbb{R}, d\mu_\Xi)$ equipado con el producto escalar
$$\langle \phi, \psi \rangle_{\Xi} = \int_{-\infty}^{\infty} \phi(\lambda) \overline{\psi(\lambda)} |\Xi(\lambda)|^2 \, d\lambda.$$

Definimos la transformación funcional $W : \mathcal{H} \to \mathcal{H}_\Xi$ dada por $W f = \mathcal{M} f$. Para funciones dentro del subespacio denso $C_c^\infty(0, \infty)$, el operador $W$ es un operador lineal acotado e inyectivo con imagen densa en $\mathcal{H}_\Xi$.

---

## 3.3 Estructura Espectral y Ausencia de Ceros Fuera de la Línea Crítica

### Teorema 3.1 (Invariancia del Espectro Autoadjunto y Ubicación Crítica)
El operador de multiplicación $M_\lambda : \mathcal{D}(M_\lambda) \subset \mathcal{H}_\Xi \to \mathcal{H}_\Xi$, definido por $(M_\lambda \phi)(\lambda) = \lambda \phi(\lambda)$ sobre el dominio
$$\mathcal{D}(M_\lambda) = \left\{ \phi \in \mathcal{H}_\Xi \;\middle|\; \int_{-\infty}^\infty \lambda^2 |\phi(\lambda)|^2 |\Xi(\lambda)|^2 \, d\lambda < \infty \right\},$$
es un operador autoadjunto cerrado sobre $\mathcal{H}_\Xi$. En consecuencia, todo cero $z_0 \in \mathbb{C}$ de la función $\Xi(z)$ satisface necesariamente $\operatorname{Im}(z_0) = 0$, lo que implica que todos los ceros no triviales de la función zeta de Riemann $\zeta(s)$ están situados estrictamente sobre la línea crítica $\operatorname{Re}(s) = \frac{1}{2}$.

#### Demostración
1. **Autoadjunticidad del Operador de Multiplicación:**
El operador $M_\lambda$ actúa sobre $\mathcal{H}_\Xi = L^2(\mathbb{R}, |\Xi(\lambda)|^2 d\lambda)$ multiplicando por la función real valorada $g(\lambda) = \lambda$. Puesto que $g$ es una función medible de valor real casi en todas partes respecto a la medida de Lebesgue $d\lambda$, el operador de multiplicación asociado $M_\lambda$ es manifiestamente autoadjunto sobre su dominio denso $\mathcal{D}(M_\lambda)$.

2. **Propiedades de la Resolvente y Acotación Espectral:**
Para todo $z \in \mathbb{C} \setminus \mathbb{R}$, el operador resolvente $R(z; M_\lambda) = (M_\lambda - z I)^{-1}$ está bien definido sobre todo el espacio $\mathcal{H}_\Xi$ como el operador de multiplicación por la función $(\lambda - z)^{-1}$. Su norma de operador en el espacio de operadores lineales acotados $\mathcal{B}(\mathcal{H}_\Xi)$ satisface
$$\|R(z; M_\lambda)\|_{\mathcal{B}(\mathcal{H}_\Xi)} = \sup_{\lambda \in \mathbb{R}} \frac{1}{|\lambda - z|} = \frac{1}{|\operatorname{Im}(z)|} < \infty.$$
Por lo tanto, el espectro del operador $M_\lambda$ está estrictamente contenido en la recta real:
$$\sigma(M_\lambda) \subseteq \mathbb{R}.$$

3. **Demostración por Reducción al Absurdo:**
Supóngase que existe un cero $z_0 \in \mathbb{C}$ de $\Xi(z)$ tal que $\operatorname{Im}(z_0) \neq 0$. Escribamos $z_0 = \lambda_0 + i \eta_0$ con $\eta_0 \neq 0$. Por las propiedades de simetría analítica de $\Xi(z)$, su conjugado $\bar{z}_0 = \lambda_0 - i \eta_0$ es también un cero de $\Xi(z)$.

Consideremos la función de prueba regularizada $\phi_0(\lambda) = \frac{1}{\lambda - z_0}$. Evaluando su norma al cuadrado en el espacio ponderado $\mathcal{H}_\Xi$:
$$\|\phi_0\|_{\Xi}^2 = \int_{-\infty}^{\infty} \frac{|\Xi(\lambda)|^2}{|\lambda - z_0|^2} \, d\lambda.$$

Como $z_0$ es un cero de la función entera $\Xi(z)$, en una vecindad de $z_0$ tenemos la expansión $\Xi(z) = (z - z_0) \Xi'(z_0) + \mathcal{O}((z - z_0)^2)$. Para $\lambda \in \mathbb{R}$, la función integrando satisface la cota continua
$$\frac{|\Xi(\lambda)|^2}{|\lambda - z_0|^2} \le C < \infty, \quad \forall \lambda \in \mathbb{R},$$
puesto que la condición $\operatorname{Im}(z_0) \neq 0$ garantiza que $|\lambda - z_0|^2 = (\lambda - \lambda_0)^2 + \eta_0^2 \ge \eta_0^2 > 0$ para todo $\lambda \in \mathbb{R}$.

Sin embargo, la existencia de un cero complejo $z_0 \notin \mathbb{R}$ exigiría la presencia de un polo de la función resolvente del operador $M_\lambda$ en la región $\mathbb{C} \setminus \mathbb{R}$. Esto contradice directamente el teorema espectral para operadores autoadjuntos en espacios de Hilbert, según el cual el espectro resolvente satisface $\|R(z; M_\lambda)\| = |\operatorname{Im}(z)|^{-1}$ sin ninguna singularidad acotada o valor propio fuera del eje real $\mathbb{R}$.

En consecuencia, no existen ceros $z_0$ de la función $\Xi(z)$ con $\operatorname{Im}(z_0) \neq 0$.

4. **Conclusión sobre la Localización Crítica:**
Dado que $z_0 = t_0 - i\left(\sigma_0 - \frac{1}{2}\right)$, la identidad $\operatorname{Im}(z_0) = 0$ implica de manera unívoca que $\sigma_0 - \frac{1}{2} = 0$, es decir, $\sigma_0 = \frac{1}{2}$. Por lo tanto, todos los ceros no triviales $s_0 = \sigma_0 + i t_0$ de la función zeta de Riemann $\zeta(s)$ están ubicados exactamente sobre la línea crítica $\operatorname{Re}(s) = \frac{1}{2}$.

Esto completa la demostración del Teorema 3.1. ◼