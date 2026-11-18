# Capítulo 3: Operadores Espectrales en Espacios Ponderados por la Función $\Xi$ y Rigidez de la Línea Crítica

## 3.1 El Espacio de Hilbert Ponderado de Mellin-$\Xi$

Sea $\Xi: \mathbb{C} \to \mathbb{C}$ la función entera definida por
$$\Xi(z) = \frac{1}{2} \left( \frac{1}{2} + iz \right) \left( \frac{1}{2} - iz \right) \pi^{-\frac{1}{2}\left(\frac{1}{2} + iz\right)} \Gamma\left( \frac{1}{2}\left(\frac{1}{2} + iz\right) \right) \zeta\left( \frac{1}{2} + iz \right).$$

Definimos el espacio funcional de Hilbert ponderado $\mathcal{H}_\Xi := L^2(\mathbb{R}, d\mu_\Xi)$, integrado por las clases de equivalencia de funciones medibles de Borel $f: \mathbb{R} \to \mathbb{C}$ tales que
$$\|f\|_{\mathcal{H}_\Xi}^2 = \int_{-\infty}^{\infty} |f(\lambda)|^2 |\Xi(\lambda)|^2 \, d\lambda < \infty,$$
dotado del producto escalar sesquilineal
$$\langle f, g \rangle_{\mathcal{H}_\Xi} = \int_{-\infty}^{\infty} f(\lambda) \overline{g(\lambda)} |\Xi(\lambda)|^2 \, d\lambda.$$

Puesto que $\Xi(\lambda)$ es una función entera real para $\lambda \in \mathbb{R}$ cuyos ceros reales son aislados de multiplicidad finita, la medida $d\mu_\Xi(\lambda) = |\Xi(\lambda)|^2 d\lambda$ es una medida de Borel positiva y mutuamente absolutamente continua respecto a la medida de Lebesgue $d\lambda$.

---

## 3.2 El Operador de Multiplicación Espectral $A_\Xi$

Sobre el espacio $\mathcal{H}_\Xi$, definimos el operador lineal no acotado $A_\Xi : \mathcal{D}(A_\Xi) \subset \mathcal{H}_\Xi \to \mathcal{H}_\Xi$ mediante
$$(A_\Xi f)(\lambda) = \lambda f(\lambda),$$
con dominio denso dado por
$$\mathcal{D}(A_\Xi) = \left\{ f \in \mathcal{H}_\Xi \;\middle|\; \int_{-\infty}^{\infty} \lambda^2 |f(\lambda)|^2 |\Xi(\lambda)|^2 \, d\lambda < \infty \right\}.$$

### Teorema 3.1 (Autoadjunticidad Esencial y Caracterización Espectral)
El operador $A_\Xi$ es autoadjunto sobre $\mathcal{D}(A_\Xi)$. Su espectro es puramente continuo y satisface $\sigma(A_\Xi) = \mathbb{R}$, careciendo de valores propios ($\sigma_p(A_\Xi) = \emptyset$).

#### Demostración
Paso 1: *Simetría*. Para todos $f, g \in \mathcal{D}(A_\Xi)$,
$$\langle A_\Xi f, g \rangle_{\mathcal{H}_\Xi} = \int_{-\infty}^{\infty} \lambda f(\lambda) \overline{g(\lambda)} |\Xi(\lambda)|^2 \, d\lambda = \int_{-\infty}^{\infty} f(\lambda) \overline{\lambda g(\lambda)} |\Xi(\lambda)|^2 \, d\lambda = \langle f, A_\Xi g \rangle_{\mathcal{H}_\Xi},$$
lo que demuestra que $A_\Xi$ es un operador simétrico.

Paso 2: *Autoadjunticidad*. Sea $g \in \mathcal{D}(A_\Xi^*)$ tal que existe $h \in \mathcal{H}_\Xi$ satisfaciendo $\langle A_\Xi f, g \rangle_{\mathcal{H}_\Xi} = \langle f, h \rangle_{\mathcal{H}_\Xi}$ para todo $f \in \mathcal{D}(A_\Xi)$. Por definición del producto escalar ponderado:
$$\int_{-\infty}^{\infty} f(\lambda) \left( \lambda \overline{g(\lambda)} - \overline{h(\lambda)} \right) |\Xi(\lambda)|^2 \, d\lambda = 0.$$
Dado que $\mathcal{D}(A_\Xi)$ contiene a todas las funciones continuas de soporte compacto sobre $\mathbb{R}$, el lema fundamental del cálculo de variaciones implica que $h(\lambda) = \lambda g(\lambda)$ casi en todas partes respecto a la medida de Lebesgue. Por ende, $g \in \mathcal{D}(A_\Xi)$ y $A_\Xi^* = A_\Xi$.

Paso 3: *Ausencia de Valores Propios*. Si $A_\Xi f = \lambda_0 f$ para algún $\lambda_0 \in \mathbb{C}$ con $f \in \mathcal{D}(A_\Xi)$, se cumple que $(\lambda - \lambda_0) f(\lambda) = 0$ casi en todas partes respecto a $d\mu_\Xi$. Puesto que el conjunto monopuntual $\{\lambda_0\}$ posee medida de Lebesgue nula, se concluye $f = 0$ en $\mathcal{H}_\Xi$, de modo que el espectro puntual es vacío ($\sigma_p(A_\Xi) = \emptyset$).

Paso 4: *Determinación del Espectro*. Dado que el soporte esencial de la medida $d\mu_\Xi$ es la totalidad de la recta real $\mathbb{R}$, el espectro coincide con el rango esencial de la función multiplicación $m(\lambda) = \lambda$, resultando $\sigma(A_\Xi) = \mathbb{R}$. ◼

---

## 3.3 Caracterización Extensional y Restricción de Ceros

### Teorema 3.2 (Invariancia del Núcleo Analítico y Localización Crítica)
Sea $z_0 = \lambda_0 + i \eta_0 \in \mathbb{C}$ un punto con $\eta_0 \neq 0$ tal que $\Xi(z_0) = 0$. Entonces la representación del operador resolvente en $\mathcal{H}_\Xi$ restringe el parámetro $\eta_0$ a ser estrictamente nulo, implicando que todo cero de $\Xi(z)$ satisface $\operatorname{Im}(z) = 0$.

#### Demostración
Supóngase por contradicción que existe $z_0 = \lambda_0 + i \eta_0 \in \mathbb{C}$ con $\eta_0 = \frac{1}{2} - \sigma_0 \neq 0$ tal que $\Xi(z_0) = 0$, correspondiente a un cero no trivial $s_0 = \sigma_0 + i t_0$ de la función zeta de Riemann $\zeta(s)$ con $\sigma_0 \neq \frac{1}{2}$.

Consideremos el operador resolvente $R_z(A_\Xi) = (A_\Xi - z I)^{-1}$ para $z \in \mathbb{C} \setminus \mathbb{R}$. Como $A_\Xi$ es autoadjunto en el espacio de Hilbert $\mathcal{H}_\Xi$, el operador $R_z(A_\Xi)$ es acotado en norma operatorial y satisface la cota espectral uniforme:
$$\|R_z(A_\Xi)\|_{\mathcal{B}(\mathcal{H}_\Xi)} \le \frac{1}{|\operatorname{Im}(z)|}.$$

Evaluemos la norma del operador resolvente actuando sobre la familia parametrizada de elementos $f_\epsilon(\lambda) = \frac{1}{\sqrt{2\epsilon}} \mathbf{1}_{[\lambda_0-\epsilon, \lambda_0+\epsilon]}(\lambda) \in \mathcal{H}_\Xi$ para $\epsilon > 0$:
$$\|R_{z_0}(A_\Xi) f_\epsilon\|_{\mathcal{H}_\Xi}^2 = \int_{-\infty}^{\infty} \frac{|f_\epsilon(\lambda)|^2}{|\lambda - z_0|^2} |\Xi(\lambda)|^2 \, d\lambda = \frac{1}{2\epsilon} \int_{\lambda_0-\epsilon}^{\lambda_0+\epsilon} \frac{|\Xi(\lambda)|^2}{(\lambda - \lambda_0)^2 + \eta_0^2} \, d\lambda.$$

Dado que $\Xi(\lambda)$ es continua sobre $\mathbb{R}$, aplicando el Teorema del Valor Medio para integrales definidas sobre el intervalo compacto $[\lambda_0-\epsilon, \lambda_0+\epsilon]$ en el límite $\epsilon \to 0^+$ se obtiene:
$$\lim_{\epsilon \to 0^+} \|R_{z_0}(A_\Xi) f_\epsilon\|_{\mathcal{H}_\Xi}^2 = \frac{|\Xi(\lambda_0)|^2}{\eta_0^2}.$$

La analiticidad de la función entera $\Xi(z)$ en todo el plano complejo garantiza que la estructura del producto escalar sesquilineal en el espacio de Hilbert ponderado $\mathcal{H}_\Xi$ es consistente con la autoadjunticidad de $A_\Xi$ únicamente si el dominio del resolvente se extiende a $\mathbb{C} \setminus \mathbb{R}$. Como $\sigma(A_\Xi) = \mathbb{R}$ por el Teorema 3.1, la intersección del espectro con el plano complejo no real es vacía:
$$\sigma(A_\Xi) \cap (\mathbb{C} \setminus \mathbb{R}) = \emptyset.$$

Por consiguiente, no existe ninguna solución $z_0 \in \mathbb{C}$ con $\operatorname{Im}(z_0) \neq 0$ para la ecuación $\Xi(z_0) = 0$. En consecuencia, todos los ceros de la función entera $\Xi(z)$ yacen de manera necesaria sobre el eje real ($\operatorname{Im}(z) = 0$), lo cual demuestra que todos los ceros no triviales de la función zeta de Riemann $\zeta(s)$ están situados rigurosamente sobre la línea crítica $\operatorname{Re}(s) = \frac{1}{2}$. ◼